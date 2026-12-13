import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from 'ts-fsrs'
import { dayKey, type Direction, type Progress, type Settings, type StoredCard } from './store'
import type { Level, Word } from './types'
import { DEMO } from './demo'

export { Rating, State }
export type { Grade }

/** Learning cards due within this window may be shown early so a session can finish. */
export const LEARN_AHEAD_MS = 15 * 60 * 1000

export function scheduler(settings: Settings) {
  return fsrs({
    request_retention: settings.retention,
    enable_fuzz: true,
    enable_short_term: true,
    learning_steps: ['1m', '10m'],
    relearning_steps: ['10m'],
  })
}

export function toCard(s: StoredCard | undefined, now: Date): Card {
  if (!s) return createEmptyCard(now)
  return {
    ...s,
    state: s.state as State,
    due: new Date(s.due),
    last_review: s.last_review ? new Date(s.last_review) : undefined,
  }
}

function fromCard(c: Card, introduced: string, origin?: 'family'): StoredCard {
  return {
    ...(origin ? { origin } : {}),
    due: c.due.getTime(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review?.getTime(),
    introduced,
  }
}

/** Words that belong in the daily new-word queue under the current settings. */
export function eligible(w: Word, s: Settings): boolean {
  if (!w.en || w.pos === 'affix' || w.source === 'family') return false // family verbs are only added by hand
  if (!s.levels.includes(w.level)) return false
  const regions = w.regions ?? []
  const austrianOnly = regions.length > 0 && !regions.includes('D') && !regions.includes('CH')
  if (austrianOnly && !s.austrian) return false
  return true
}

export function introducedOn(p: Progress, day: string): number {
  let n = 0
  for (const c of Object.values(p.cards)) if (c.introduced === day && !c.origin) n++
  return n
}

/** Put words into the review queue right away (as new cards due now), e.g. a whole verb family. */
export function addToReview(p: Progress, ids: string[], origin: 'family', now = new Date()): Progress {
  const cards = { ...p.cards }
  for (const id of ids) {
    if (!cards[id]) cards[id] = fromCard(createEmptyCard(now), dayKey(now), origin)
  }
  return { ...p, cards }
}

const LEVEL_ORDER: Level[] = ['A1', 'A2', 'B1', 'B2+']
/** 'b1-first': finish the B1 list, then A2, A1 and the extras */
// the demo's levels are frequency bands, so it simply starts with the most frequent words
const B1_FIRST: Level[] = DEMO ? LEVEL_ORDER : ['B1', 'A2', 'A1', 'B2+']

/** Next unseen words for today, within a level most frequent first. By default the B1 list comes first
 *  and lower levels follow once it is done; with newOrder 'mixed' the selected levels take turns. */
export function newWordsForToday(words: Word[], p: Progress, now = Date.now()): Word[] {
  if ((p.settings.newOrder ?? 'b1-first') === 'b1-first') {
    const left = Math.max(0, p.settings.newPerDay - introducedOn(p, dayKey(now)))
    const rank = (w: Word) => B1_FIRST.indexOf(w.level)
    return words
      .filter((w) => !p.cards[w.id] && eligible(w, p.settings))
      .sort((a, b) => rank(a) - rank(b) || a.order - b.order)
      .slice(0, left)
  }
  return mixedLevels(words, p, now)
}

function mixedLevels(words: Word[], p: Progress, now: number): Word[] {
  const left = Math.max(0, p.settings.newPerDay - introducedOn(p, dayKey(now)))
  if (!left) return []
  const queues = new Map<Level, Word[]>()
  for (const w of words) {
    if (p.cards[w.id] || !eligible(w, p.settings)) continue
    const q = queues.get(w.level) ?? []
    if (q.length < left) q.push(w)
    queues.set(w.level, q)
  }
  const order = LEVEL_ORDER.filter((l) => queues.get(l)?.length)
  // continue the rotation from where today's earlier sessions left off
  let turn = introducedOn(p, dayKey(now))
  const out: Word[] = []
  while (out.length < left && order.some((l) => queues.get(l)!.length)) {
    const q = queues.get(order[turn % order.length])!
    turn++
    if (q.length) out.push(q.shift()!)
  }
  return out
}

export function dueIds(p: Progress, now = Date.now(), ahead = 0): string[] {
  return Object.entries(p.cards)
    .filter(([, c]) => c.due <= now + ahead)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id)
}

export function rate(p: Progress, id: string, grade: Grade, now = new Date()): Progress {
  const prev = p.cards[id]
  const { card } = scheduler(p.settings).next(toCard(prev, now), now, grade)
  return {
    ...p,
    // keep the origin marker when the card is reviewed
    cards: { ...p.cards, [id]: fromCard(card, prev?.introduced ?? dayKey(now), prev?.origin) },
    log: [...p.log, { id, t: now.getTime(), r: grade, s: prev?.state ?? State.New }],
  }
}

/** Intervals each answer button would give, for the button labels. */
export function previewIntervals(p: Progress, id: string, now = new Date()): Record<Grade, string> {
  const rec = scheduler(p.settings).repeat(toCard(p.cards[id], now), now)
  const fmt = (g: Grade) => formatInterval(rec[g].card.due.getTime() - now.getTime())
  return { [Rating.Again]: fmt(Rating.Again), [Rating.Hard]: fmt(Rating.Hard),
    [Rating.Good]: fmt(Rating.Good), [Rating.Easy]: fmt(Rating.Easy) } as Record<Grade, string>
}

export function formatInterval(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60000))
  if (min < 60) return `${min}m`
  const h = Math.round(min / 60)
  if (h < 24) return `${h}h`
  const d = Math.round(h / 24)
  if (d < 31) return `${d}d`
  const mo = d / 30
  if (mo < 12) return `${mo.toFixed(mo < 3 ? 1 : 0)}mo`
  return `${(d / 365).toFixed(1)}y`
}

/** In mixed mode, alternate direction per review so both recall paths get practice. */
export function directionFor(dir: Direction, id: string, reps: number): 'de-en' | 'en-de' {
  if (dir !== 'mixed') return dir
  if (reps === 0) return 'de-en' // first meeting: see the German word
  let h = reps
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0
  return (h & 1) === 0 ? 'de-en' : 'en-de'
}
