/** Lesson content blocks. Text supports **bold** and _italic_ inline markup. */
export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'tip'; text: string }
  | { t: 'ex'; items: [de: string, en: string][] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }

interface ExerciseBase {
  en?: string // translation / hint shown after answering (or as a hint for gap fills)
  explain?: string // why the answer is right
}

/** Pick one option; `q` contains ___ where the answer goes. */
export interface ChoiceEx extends ExerciseBase { type: 'choice'; q: string; options: string[]; answer: number }
/** Type the missing word(s); any of `answers` counts. */
export interface ClozeEx extends ExerciseBase { type: 'cloze'; q: string; answers: string[]; hint?: string }
/** Put the words in order; `words` is the correct order, `alt` other valid orders. */
export interface OrderEx extends ExerciseBase { type: 'order'; words: string[]; alt?: string[][]; end?: string }
/** Rewrite a sentence; any of `answers` counts. */
export interface TransformEx extends ExerciseBase { type: 'transform'; prompt: string; answers: string[] }

export type Exercise = ChoiceEx | ClozeEx | OrderEx | TransformEx

/** Generated drills draw on the word database; see generators.ts */
export type GeneratorId =
  | 'konnektoren' | 'adverbien' | 'relativ' | 'praeteritum' | 'plusquamperfekt' | 'konjunktiv2'
  | 'adjektiv' | 'genitiv' | 'ndeklination' | 'passiv' | 'verbprep'
  | 'praesens' | 'perfekt' | 'modal' | 'imperativ' | 'akkusativ' | 'dativ' | 'possessiv' | 'komparativ'
  | 'trennbar' | 'praetModal'

export type GrammarLevel = 'A1' | 'A2' | 'B1'

export interface Topic {
  id: string
  /** defaults to B1 */
  level?: GrammarLevel
  title: string
  en: string
  summary: string
  lesson: Block[]
  exercises: Exercise[]
  generators?: GeneratorId[]
}

/** An exercise instance in a practice session, with a stable key for progress tracking. */
export interface PracticeItem { key: string; ex: Exercise; generated: boolean }
