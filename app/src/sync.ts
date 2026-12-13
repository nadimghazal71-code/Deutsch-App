import { DEFAULT_SETTINGS, type LogEntry, type Progress, type StoredCard, type TopicProgress } from './store'

/**
 * Laptop ↔ phone sync. Both devices keep full local copies; syncing merges them so nothing is lost:
 *  - cards: the version with the most recent review wins
 *  - review log, grammar and drill results: union (deduplicated by time)
 *  - settings: the most recently changed copy wins
 *  - a reset on one device (resetAt) drops everything older on all devices
 */

const cardTime = (c: StoredCard) => c.last_review ?? 0

function mergeCards(a: Record<string, StoredCard>, b: Record<string, StoredCard>, resetAt: number) {
  const out: Record<string, StoredCard> = {}
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[id], y = b[id]
    let c = !x ? y : !y ? x : cardTime(x) !== cardTime(y) ? (cardTime(x) > cardTime(y) ? x : y) : x.reps >= y.reps ? x : y
    if (resetAt && cardTime(c) < resetAt) continue
    if (x && y && c) c = { ...c, introduced: x.introduced < y.introduced ? x.introduced : y.introduced }
    if (c) out[id] = c
  }
  return out
}

function mergeLog(a: LogEntry[], b: LogEntry[], resetAt: number): LogEntry[] {
  const seen = new Map<string, LogEntry>()
  for (const l of [...a, ...b]) if (l.t >= resetAt) seen.set(`${l.id}|${l.t}`, l)
  return [...seen.values()].sort((x, y) => x.t - y.t)
}

function mergeTopics(a: Record<string, TopicProgress> = {}, b: Record<string, TopicProgress> = {}, resetAt: number, cap: number) {
  const out: Record<string, TopicProgress> = {}
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[id], y = b[id]
    const seen = new Map<string, [string, 0 | 1, number]>()
    for (const r of [...(x?.results ?? []), ...(y?.results ?? [])]) if (r[2] >= resetAt) seen.set(`${r[0]}|${r[2]}`, r)
    const results = [...seen.values()].sort((p, q) => p[2] - q[2]).slice(-cap)
    const reads = [x?.read, y?.read].filter((v): v is number => !!v && v >= resetAt)
    out[id] = { results, ...(reads.length ? { read: Math.min(...reads) } : {}) }
  }
  return out
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const resetAt = Math.max(a.resetAt ?? 0, b.resetAt ?? 0)
  const settingsFrom = (a.settingsUpdated ?? 0) >= (b.settingsUpdated ?? 0) ? a : b
  return {
    version: 1,
    cards: mergeCards(a.cards, b.cards, resetAt),
    log: mergeLog(a.log, b.log, resetAt),
    grammar: mergeTopics(a.grammar, b.grammar, resetAt, 120),
    drills: mergeTopics(a.drills, b.drills, resetAt, 300),
    // defaults fill any field missing from an older or partial copy
    settings: { ...DEFAULT_SETTINGS, ...settingsFrom.settings },
    settingsUpdated: settingsFrom.settingsUpdated,
    lastExport: Math.max(a.lastExport ?? 0, b.lastExport ?? 0) || undefined,
    resetAt: resetAt || undefined,
  }
}

/** Cheap content fingerprint: every change adds a log/result entry or bumps a timestamp. */
export function fingerprint(p: Progress): string {
  const topics = (t?: Record<string, TopicProgress>) =>
    Object.values(t ?? {}).reduce((s, x) => s + x.results.length + (x.read ? 1 : 0), 0)
  return [Object.keys(p.cards).length, p.log.length, p.log.at(-1)?.t ?? 0, topics(p.grammar), topics(p.drills),
    p.settingsUpdated ?? 0, p.lastExport ?? 0, p.resetAt ?? 0].join('|')
}

export type SyncState =
  | { kind: 'idle' }
  | { kind: 'syncing' }
  | { kind: 'ok'; at: number }
  | { kind: 'offline' } // network down
  | { kind: 'login' } // Access session expired
  | { kind: 'unavailable' } // no sync server (e.g. local dev without the Worker)

const API = `${import.meta.env.BASE_URL}api/progress`

export function createSyncer(opts: {
  get: () => Progress
  apply: (p: Progress) => void
  onState: (s: SyncState) => void
}) {
  let rev = 0
  let running = false
  let again = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let lastPushed = ''

  async function fetchRemote(): Promise<{ rev: number; progress: Progress | null } | SyncState> {
    let res: Response
    try {
      res = await fetch(API, { credentials: 'same-origin', redirect: 'manual', cache: 'no-store' })
    } catch {
      return navigator.onLine ? { kind: 'unavailable' } : { kind: 'offline' }
    }
    if (res.type === 'opaqueredirect' || res.status === 401 || res.status === 403) return { kind: 'login' }
    if (res.status === 204) return { rev: 0, progress: null }
    if (!res.ok || !(res.headers.get('content-type') ?? '').includes('json')) return { kind: 'unavailable' }
    return (await res.json()) as { rev: number; progress: Progress }
  }

  async function run() {
    if (running) { again = true; return }
    running = true
    opts.onState({ kind: 'syncing' })
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const remote = await fetchRemote()
        if ('kind' in remote) { opts.onState(remote); return }
        rev = remote.rev
        const merged = remote.progress ? mergeProgress(opts.get(), remote.progress) : opts.get()
        const fp = fingerprint(merged)
        if (!remote.progress || fp !== fingerprint(remote.progress)) {
          const res = await fetch(API, {
            method: 'PUT', credentials: 'same-origin', redirect: 'manual',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ baseRev: rev, progress: merged }),
          })
          if (res.status === 409) continue // another device wrote in between: merge again
          if (res.type === 'opaqueredirect' || res.status === 401) { opts.onState({ kind: 'login' }); return }
          if (!res.ok) { opts.onState({ kind: 'unavailable' }); return }
          rev = ((await res.json()) as { rev: number }).rev
        }
        lastPushed = fp
        // fold in anything that changed locally while we were talking to the server
        const latest = mergeProgress(opts.get(), merged)
        if (fingerprint(latest) !== fingerprint(opts.get())) opts.apply(latest)
        opts.onState({ kind: 'ok', at: Date.now() })
        return
      }
      opts.onState({ kind: 'unavailable' })
    } catch {
      opts.onState({ kind: navigator.onLine ? 'unavailable' : 'offline' })
    } finally {
      running = false
      if (again) { again = false; schedule(1000) }
    }
  }

  function schedule(ms = 3000) {
    clearTimeout(timer)
    timer = setTimeout(run, ms)
  }

  return {
    now: run,
    /** call after every local change; pushes a few seconds later (batched) */
    changed: () => { if (fingerprint(opts.get()) !== lastPushed) schedule() },
  }
}
