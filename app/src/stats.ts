import { State } from './srs'
import { dayKey, type Progress } from './store'
import type { Level, Word } from './types'

export function reviewsByDay(p: Progress): Map<string, { n: number; again: number }> {
  const m = new Map<string, { n: number; again: number }>()
  for (const l of p.log) {
    const k = dayKey(l.t)
    const e = m.get(k) ?? { n: 0, again: 0 }
    e.n++
    if (l.r === 1) e.again++
    m.set(k, e)
  }
  return m
}

/** Consecutive study days ending today (or yesterday, if today isn't done yet). */
export function streak(p: Progress, now = Date.now()): number {
  const days = new Set(p.log.map((l) => dayKey(l.t)))
  const d = new Date(now)
  let n = 0
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  while (days.has(dayKey(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** Share of reviews of already-learned cards answered without "Again" over the last 30 days. */
export function retention(p: Progress, now = Date.now()): number | null {
  const since = now - 30 * 86400000
  const rev = p.log.filter((l) => l.t >= since && l.s === State.Review)
  if (rev.length < 10) return null
  return rev.filter((l) => l.r > 1).length / rev.length
}

export function levelCounts(words: Word[], p: Progress) {
  const out: Record<Level, { total: number; seen: number; mature: number }> = {
    B1: { total: 0, seen: 0, mature: 0 }, 'B2+': { total: 0, seen: 0, mature: 0 },
    A2: { total: 0, seen: 0, mature: 0 }, A1: { total: 0, seen: 0, mature: 0 },
  }
  for (const w of words) {
    if (!w.en || w.pos === 'affix') continue
    const o = out[w.level]
    o.total++
    const c = p.cards[w.id]
    if (c) {
      o.seen++
      if (c.scheduled_days >= 21) o.mature++
    }
  }
  return out
}

/** Everything studied per day: vocabulary reviews + grammar answers + drill answers. */
export function activityByDay(p: Progress): Map<string, number> {
  const m = new Map<string, number>()
  const add = (t: number) => { const k = dayKey(t); m.set(k, (m.get(k) ?? 0) + 1) }
  for (const l of p.log) add(l.t)
  for (const tp of Object.values(p.grammar ?? {})) for (const r of tp.results) add(r[2])
  for (const tp of Object.values(p.drills ?? {})) for (const r of tp.results) add(r[2])
  return m
}

/** Words per day actually introduced over the last 14 days (for a realistic finish estimate).
 *  Returns null until there is at least a week of history — before that the setting is the better guess. */
export function recentNewPerDay(p: Progress, now = Date.now()): number | null {
  const intro = Object.values(p.cards).map((c) => c.introduced).sort()
  if (!intro.length) return null
  const firstDay = new Date(intro[0] + 'T12:00:00').getTime()
  const historyDays = Math.floor((now - firstDay) / 86400000) + 1
  if (historyDays < 7) return null
  const window = Math.min(14, historyDays)
  const since = dayKey(now - window * 86400000)
  return intro.filter((d) => d > since).length / window
}

export function dueForecast(p: Progress, days = 7, now = Date.now()): number[] {
  const out = new Array(days).fill(0)
  const start = new Date(now)
  start.setHours(4, 0, 0, 0)
  if (start.getTime() > now) start.setDate(start.getDate() - 1)
  for (const c of Object.values(p.cards)) {
    const i = Math.max(0, Math.floor((c.due - start.getTime()) / 86400000))
    if (i < days) out[i]++
  }
  return out
}
