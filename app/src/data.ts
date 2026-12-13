import type { SentenceBank } from './grammar/generators'
import type { FormsMap, Word } from './types'
import { familyOnlyWords } from './wordFamilies'

const base = import.meta.env.BASE_URL

let wordsPromise: Promise<Word[]> | null = null
let formsPromise: Promise<FormsMap> | null = null

export function loadWords(): Promise<Word[]> {
  wordsPromise ??= fetch(`${base}data/words.json`).then(async (r) => {
    if (!r.ok) throw new Error(`words.json: ${r.status}`)
    const words = (await r.json()) as Word[]
    // family verbs missing from the word list become regular words, so they can be reviewed as cards
    return [...words, ...familyOnlyWords(words)]
  })
  return wordsPromise
}

/** Conjugation/declension tables are only needed when a card is opened, so load lazily. */
export function loadForms(): Promise<FormsMap> {
  formsPromise ??= fetch(`${base}data/forms.json`).then((r) => {
    if (!r.ok) throw new Error(`forms.json: ${r.status}`)
    return r.json()
  })
  return formsPromise
}

let sentsPromise: Promise<SentenceBank | null> | null = null

/** Tatoeba gap sentences for the generated grammar drills (optional: drills degrade gracefully without). */
export function loadSentences(): Promise<SentenceBank | null> {
  sentsPromise ??= fetch(`${base}data/grammar_sentences.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null)
  return sentsPromise
}

/** 'der Tisch', 'die Leute' (plural-only), or the bare lemma for non-nouns. */
export function headword(w: Word): string {
  if (w.pos === 'noun' && w.pluralOnly) return `die ${w.de}`
  if (w.article) return `${w.article} ${w.de}`
  if (w.verb?.reflexive === 'always') return `sich ${w.de}`
  if (w.verb?.reflexive === 'optional') return `(sich) ${w.de}`
  return w.de
}
