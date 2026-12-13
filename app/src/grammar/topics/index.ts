import type { GrammarLevel, Topic } from '../types'
import { A1_TOPICS } from './a1'
import { A2_TOPICS } from './a2'
import { adjektiv } from './adjektiv'
import { genitiv } from './genitiv'
import { indirekteFragen } from './indirekteFragen'
import { infinitivZu } from './infinitivZu'
import { konjunktiv2 } from './konjunktiv2'
import { konnektoren } from './konnektoren'
import { nDeklination } from './nDeklination'
import { passiv } from './passiv'
import { praeteritum } from './praeteritum'
import { reflexiv } from './reflexiv'
import { relativsaetze } from './relativsaetze'
import { verbenPraepositionen } from './verbenPraepositionen'
import { wortstellung } from './wortstellung'
import { zweiteilig } from './zweiteilig'

export const topicLevel = (t: Topic): GrammarLevel => t.level ?? 'B1'

/** A1 → A2 → B1 syllabus in study order. */
export const TOPICS: Topic[] = [
  ...A1_TOPICS,
  ...A2_TOPICS,
  wortstellung,
  konnektoren,
  praeteritum,
  relativsaetze,
  adjektiv,
  verbenPraepositionen,
  reflexiv,
  passiv,
  konjunktiv2,
  infinitivZu,
  indirekteFragen,
  genitiv,
  nDeklination,
  zweiteilig,
]

export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]))
