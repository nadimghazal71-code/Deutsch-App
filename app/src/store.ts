import { get, set } from 'idb-keyval'
import type { Level } from './types'

export type Direction = 'de-en' | 'en-de' | 'mixed'

export interface Settings {
  newPerDay: number
  direction: Direction
  levels: Level[]
  austrian: boolean // include Austria-only words (Swiss words are always included)
  autoplay: boolean
  retention: number
  schema?: number // settings version, see migrate()
  newOrder?: 'b1-first' | 'mixed' // order of new words across levels
}

/** ts-fsrs Card with dates stored as epoch ms so it survives JSON export. */
export interface StoredCard {
  due: number
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: number
  last_review?: number
  introduced: string // day key the word was first studied
  origin?: 'family' // added by hand from a word family (doesn't count toward the daily new-word limit)
}

export interface LogEntry {
  id: string
  t: number // review time, epoch ms
  r: number // rating 1..4 (Again, Hard, Good, Easy)
  s: number // card state before the review
}

/** Grammar results per topic: [exercise key, correct (1/0), time]. Newest last, capped. */
export interface TopicProgress {
  read?: number
  results: [string, 0 | 1, number][]
}

export interface Progress {
  version: 1
  cards: Record<string, StoredCard>
  log: LogEntry[]
  settings: Settings
  grammar?: Record<string, TopicProgress>
  drills?: Record<string, TopicProgress>
  lastExport?: number
  settingsUpdated?: number // for sync: the newer settings win
  resetAt?: number // for sync: data older than a reset is dropped on every device
}

export const DEFAULT_SETTINGS: Settings = {
  newPerDay: 20,
  direction: 'de-en',
  levels: ['A1', 'A2', 'B1'],
  austrian: false,
  autoplay: true,
  retention: 0.9,
  schema: 2,
  newOrder: 'b1-first',
}

const KEY = 'progress-v1'

export function emptyProgress(): Progress {
  return { version: 1, cards: {}, log: [], settings: { ...DEFAULT_SETTINGS } }
}

/** One-off settings upgrades for progress saved by older versions of the app. */
function migrate(p: Progress): Progress {
  const s = { ...DEFAULT_SETTINGS, ...p.settings }
  if ((s.schema ?? 1) < 2) {
    // v2: practise A1 + A2 + B1 together (the user asked for all three levels)
    s.levels = [...new Set<Level>(['A1', 'A2', 'B1', ...s.levels])]
    s.schema = 2
  }
  return { ...emptyProgress(), ...p, settings: s }
}

export async function loadProgress(): Promise<Progress> {
  try {
    const p = await get<Progress>(KEY)
    if (p) return migrate(p)
  } catch (e) {
    console.warn('could not read progress', e)
  }
  return emptyProgress()
}

export function saveProgress(p: Progress): Promise<void> {
  return set(KEY, p)
}

/** A study day starts at 04:00 local time, so late-night sessions count for the same day. */
export function dayKey(t: number | Date = Date.now()): string {
  const d = new Date(typeof t === 'number' ? t : t.getTime())
  d.setHours(d.getHours() - 4)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function exportProgress(p: Progress): void {
  const blob = new Blob([JSON.stringify(p)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `deutsch-progress-${dayKey()}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

export async function parseImport(file: File): Promise<Progress> {
  const p = JSON.parse(await file.text()) as Progress
  if (p?.version !== 1 || typeof p.cards !== 'object' || !Array.isArray(p.log)) {
    throw new Error('Not a progress file from this app')
  }
  return migrate(p)
}
