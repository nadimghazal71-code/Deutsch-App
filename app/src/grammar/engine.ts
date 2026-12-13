import type { Progress, TopicProgress } from '../store'
import { GENERATORS, type GenContext } from './generators'
import { TOPICS, topicLevel } from './topics'
import type { Exercise, PracticeItem, Topic } from './types'

const MAX_RESULTS = 120
const MASTERY_WINDOW = 20

export function topicProgress(p: Progress, id: string): TopicProgress {
  return p.grammar?.[id] ?? { results: [] }
}

export function markRead(p: Progress, id: string): Progress {
  const tp = topicProgress(p, id)
  if (tp.read) return p
  return { ...p, grammar: { ...p.grammar, [id]: { ...tp, read: Date.now() } } }
}

export function recordResult(p: Progress, topicId: string, key: string, ok: boolean): Progress {
  const tp = topicProgress(p, topicId)
  const results = [...tp.results, [key, ok ? 1 : 0, Date.now()] as [string, 0 | 1, number]].slice(-MAX_RESULTS)
  return { ...p, grammar: { ...p.grammar, [topicId]: { ...tp, results } } }
}

/** Accuracy over the last answers of a topic; null until there are enough answers. */
export function mastery(tp: TopicProgress): { acc: number | null; n: number } {
  const last = tp.results.slice(-MASTERY_WINDOW)
  if (last.length < 5) return { acc: null, n: tp.results.length }
  return { acc: last.reduce((s, r) => s + r[1], 0) / last.length, n: tp.results.length }
}

/** Topics for the levels the learner has selected (A1 → A2 → B1 order). */
export function activeTopics(p: Progress): Topic[] {
  const levels = new Set<string>(p.settings.levels)
  if (levels.has('B2+')) levels.add('B1')
  const list = TOPICS.filter((t) => levels.has(topicLevel(t)))
  return list.length ? list : TOPICS
}

/** Grammar of the day: next unread topic, else the weakest one, else the one practised longest ago. */
export function suggestTopic(p: Progress): Topic {
  const topics = activeTopics(p)
  const unread = topics.find((t) => !topicProgress(p, t.id).read)
  if (unread) return unread
  const scored = topics.map((t) => {
    const tp = topicProgress(p, t.id)
    const { acc } = mastery(tp)
    const last = tp.results.at(-1)?.[2] ?? 0
    return { t, acc: acc ?? 0, last }
  })
  const weak = scored.filter((s) => s.acc < 0.75).sort((a, b) => a.acc - b.acc)
  if (weak.length) return weak[0].t
  return scored.sort((a, b) => a.last - b.last)[0].t
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A practice round: hand-written exercises (mistakes and unseen ones first) topped up with generated drills. */
export function buildSession(topic: Topic, ctx: GenContext, p: Progress, size = 10): PracticeItem[] {
  const rng = mulberry32(Date.now() & 0xffffffff)
  const last = new Map<string, 0 | 1>()
  for (const [k, ok] of topicProgress(p, topic.id).results) last.set(k, ok)

  const authored: PracticeItem[] = topic.exercises.map((ex, i) => ({ key: `${topic.id}:${i}`, ex, generated: false }))
  const priority = (it: PracticeItem) => {
    const r = last.get(it.key)
    return (r === 0 ? 0 : r === undefined ? 1 : 2) + rng()
  }
  authored.sort((a, b) => priority(a) - priority(b))

  const gens = topic.generators ?? []
  const nAuthored = gens.length ? Math.min(authored.length, Math.ceil(size * 0.6)) : Math.min(authored.length, size)
  const items = authored.slice(0, nAuthored)
  const seen = new Set(items.map((i) => i.key))
  for (let tries = 0; items.length < size && gens.length && tries < 60; tries++) {
    const it = GENERATORS[gens[tries % gens.length]](ctx, rng)
    if (it && !seen.has(it.key)) { items.push(it); seen.add(it.key) }
  }
  // shuffle so generated drills are mixed in
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

/** Lenient comparison: case, punctuation, spacing, typographic quotes and Swiss ss/ß don't matter. */
export function normalize(s: string): string {
  return s.toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/[„“”"‚‘’'.,!?;:()…–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function isCorrect(ex: Exercise, input: string | number | string[]): boolean {
  switch (ex.type) {
    case 'choice': return input === ex.answer
    case 'cloze': return ex.answers.some((a) => normalize(a) === normalize(String(input)))
    case 'transform': return ex.answers.some((a) => normalize(a) === normalize(String(input)))
    case 'order': {
      const got = normalize((input as string[]).join(' '))
      return [ex.words, ...(ex.alt ?? [])].some((w) => normalize(w.join(' ')) === got)
    }
  }
}

export function correctAnswer(ex: Exercise): string {
  switch (ex.type) {
    case 'choice': return ex.options[ex.answer]
    case 'cloze': return ex.answers[0]
    case 'transform': return ex.answers[0]
    case 'order': return ex.words.join(' ') + (ex.end ?? '')
  }
}
