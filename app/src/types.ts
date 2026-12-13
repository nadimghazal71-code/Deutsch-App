export type Level = 'A1' | 'A2' | 'B1' | 'B2+'
export type Article = 'der' | 'die' | 'das'

export interface Example {
  de: string
  en?: string
  src: 'goethe' | 'wiktionary' | 'tatoeba' | 'family'
  tid?: number
}

export interface VerbInfo {
  pres3?: string
  prat?: string
  pp?: string
  aux?: string
  prep?: string
  case?: 'Akkusativ' | 'Dativ'
  strong?: boolean
  separable?: boolean
  transitive?: boolean
  reflexive?: 'always' | 'optional'
}

export interface Word {
  id: string
  de: string
  display?: string
  pos: string
  article?: Article
  plural?: string
  pluralOnly?: boolean
  genitive?: string
  feminine?: { lemma: string; plural: string }
  compoundOf?: string
  verb?: VerbInfo
  adj?: { comp: string; sup?: string }
  en?: string
  senses: string[]
  level: Level
  source: string
  lists: string[]
  lesson?: string
  topic?: string
  regions?: string[]
  see?: string
  ipa?: string
  audio?: string
  tatoeba: number
  examples: Example[]
  order: number
}

export interface VerbTables {
  present: (string | null)[]
  preterite: (string | null)[]
  subj1: (string | null)[]
  subj2: (string | null)[]
  imperative: (string | null)[]
  pp: string | null
  zu: string | null
}

export interface NounTable {
  sg: (string | null)[]
  pl: (string | null)[]
}

export type FormsMap = Record<string, { verb?: VerbTables; noun?: NounTable }>
