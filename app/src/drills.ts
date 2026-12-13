import { VERB_PREP } from './grammar/verbPrep'
import type { PracticeItem } from './grammar/types'
import type { Progress, TopicProgress } from './store'
import type { FormsMap, Word } from './types'
import { DEMO } from './demo'

export type DrillId = 'artikel' | 'plural' | 'perfekt' | 'trennbar' | 'kasus'

export interface Drill { id: DrillId; title: string; en: string; icon: string }

export const DRILLS: Drill[] = [
  { id: 'artikel', title: 'der, die oder das?', en: 'Noun genders', icon: '🎯' },
  { id: 'plural', title: 'Plural', en: 'Plural forms', icon: '👥' },
  { id: 'perfekt', title: 'Perfekt', en: 'haben/sein + Partizip II', icon: '⏪' },
  { id: 'trennbar', title: 'Trennbare Verben', en: 'Separable verbs', icon: '✂️' },
  { id: 'kasus', title: 'Akkusativ oder Dativ?', en: 'Case after verbs and prepositions', icon: '🔀' },
]

const MAX_RESULTS = 300
const ROUND = 15

export function drillProgress(p: Progress, id: DrillId): TopicProgress {
  return p.drills?.[id] ?? { results: [] }
}

export function recordDrill(p: Progress, id: DrillId, key: string, ok: boolean): Progress {
  const tp = drillProgress(p, id)
  const results = [...tp.results, [key, ok ? 1 : 0, Date.now()] as [string, 0 | 1, number]].slice(-MAX_RESULTS)
  return { ...p, drills: { ...p.drills, [id]: { ...tp, results } } }
}

export function drillAccuracy(tp: TopicProgress, window = 50): number | null {
  const last = tp.results.slice(-window)
  return last.length < 5 ? null : last.reduce((s, r) => s + r[1], 0) / last.length
}

// ---------------------------------------------------------------- helpers
const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]]
  }
  return r
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const PRON = ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie']

/** Words already studied come first (that's what needs consolidating), topped up with frequent core words;
 *  words missed in this drill recently are always included. */
function pickPool(all: Word[], p: Progress, id: DrillId, n: number): Word[] {
  // stay within the levels chosen in the settings (fall back to everything if that leaves too little)
  const inLevels = all.filter((w) => p.settings.levels.includes(w.level))
  const pool = inLevels.length >= n ? inLevels : all
  const missed = new Set(drillProgress(p, id).results.slice(-60).filter((r) => !r[1]).map((r) => r[0].split(':')[1]))
  const learned = pool.filter((w) => p.cards[w.id])
  const core = pool.filter((w) => !p.cards[w.id]).slice(0, 400)
  const first = shuffle(pool.filter((w) => missed.has(w.id))).slice(0, Math.ceil(n / 3))
  const rest = shuffle(learned.length >= n ? learned : [...learned, ...core]).filter((w) => !first.includes(w))
  return shuffle([...first, ...rest.slice(0, n - first.length)])
}

const core = (w: Word) => w.level !== 'B2+' && w.tatoeba > 3 && !w.de.includes(' ')
const byFreq = (a: Word, b: Word) => b.tatoeba - a.tatoeba

// ---------------------------------------------------------------- plural distractors
const UML: Record<string, string> = { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' }
function umlaut(w: string): string {
  const m = w.match(/(au|[aouAOU])(?=[^aeiouäöüAEIOUÄÖÜ]*(e[lnr]?)?$)/)
  if (!m || m.index === undefined) return w
  const rep = m[1] === 'au' ? 'äu' : UML[m[1]]
  return w.slice(0, m.index) + rep + w.slice(m.index + m[1].length)
}
function pluralCandidates(sg: string, article: string): string[] {
  const u = umlaut(sg)
  const c = [sg + 's', sg]
  if (/e$/.test(sg)) c.push(sg + 'n', u + 'n', sg.slice(0, -1) + 'er')
  else if (/en$/.test(sg)) c.push(u, sg + 's')
  else if (/(el|er)$/.test(sg)) c.push(sg + 'n', u, sg + 's')
  else c.push(u, sg + 'er', u + 'er', sg + 'e', u + 'e', sg + 'en')
  if (article === 'die' && /in$/.test(sg)) c.push(sg + 'nen', sg + 'en')
  return c
}

// ---------------------------------------------------------------- builders
function artikel(words: Word[], _f: FormsMap, p: Progress): PracticeItem[] {
  const pool = words.filter((w) => w.pos === 'noun' && w.article && !w.pluralOnly && core(w)).sort(byFreq)
  return pickPool(pool, p, 'artikel', ROUND).map((w) => {
    const options = ['der', 'die', 'das']
    return {
      key: `artikel:${w.id}`, generated: true,
      ex: { type: 'choice', q: `___ ${w.de}`, options, answer: options.indexOf(w.article!), en: w.en,
        explain: w.compoundOf ? `Compound nouns take the gender of the last part: ${w.article} ${w.compoundOf}.` : genderHint(w) },
    }
  })
}

/** Ending rules of thumb — only shown when the word actually follows the rule (there are exceptions). */
function genderHint(w: Word): string | undefined {
  const d = w.de
  if (w.article === 'die' && /(ung|heit|keit|schaft|ion|tät|ik|ei)$/.test(d)) return 'Endings -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei are feminine.'
  if (w.article === 'das' && /(chen|lein|ment|um)$/.test(d)) return 'Endings -chen, -lein, -ment, -um are neuter.'
  if (w.article === 'der' && /(ling|ismus|or|ich|ig)$/.test(d)) return 'Endings -ling, -ismus, -or, -ich, -ig are masculine.'
  if (w.article === 'das' && /^Ge.*e$/.test(d)) return 'Many Ge-…-e nouns are neuter (das Gebäude, das Gemüse).'
  if (w.article === 'die' && /e$/.test(d)) return 'Most nouns ending in -e are feminine.'
  return undefined
}

function plural(words: Word[], forms: FormsMap, p: Progress): PracticeItem[] {
  // only plurals the Goethe list states explicitly ('der Fuß, ¨-e') and Wiktionary agrees with —
  // avoids uncountables with dubious plurals (die Post → die Posten)
  const pool = words.filter((w) => w.pos === 'noun' && w.article && w.plural && !w.pluralOnly && core(w)
    && (DEMO || (w.source === 'goethe_b1' && /,\s*(¨?-\w*|[A-ZÄÖÜ]\w+)/.test(w.display ?? '')))
    && forms[w.id]?.noun?.pl[0] === w.plural).sort(byFreq)
  return pickPool(pool, p, 'plural', ROUND).map((w) => {
    const correct = `die ${w.plural}`
    const distractors = shuffle([...new Set(pluralCandidates(w.de, w.article!))].filter((c) => c !== w.plural)).slice(0, 3)
    const options = shuffle([correct, ...distractors.map((d) => `die ${d}`)])
    return {
      key: `plural:${w.id}`, generated: true,
      ex: { type: 'choice', q: `${w.article} ${w.de} → ___`, options, answer: options.indexOf(correct), en: w.en },
    }
  })
}

function perfekt(words: Word[], _f: FormsMap, p: Progress): PracticeItem[] {
  const pool = words.filter((w) => w.pos === 'verb' && w.verb?.pp && w.verb.aux && core(w) && !w.verb.reflexive).sort(byFreq)
  return pickPool(pool, p, 'perfekt', ROUND).map((w) => {
    const v = w.verb!
    const auxes = v.aux!.split('/')
    return {
      key: `perfekt:${w.id}`, generated: true,
      ex: { type: 'cloze', q: `Er/sie ___ (${w.de}, Perfekt)`, answers: auxes.map((a) => `${a} ${v.pp}`), en: w.en,
        explain: auxes.includes('ist') ? 'sein: movement or change of state (and sein, bleiben, passieren).' : 'haben: most verbs, including all with an Akkusativ object.' },
    }
  })
}

function trennbar(words: Word[], forms: FormsMap, p: Progress): PracticeItem[] {
  const pool = words.filter((w) => w.pos === 'verb' && w.verb?.separable && !w.verb.reflexive && core(w)
    && forms[w.id]?.verb?.present.every((x) => x && x.includes(' '))).sort(byFreq)
  return pickPool(pool, p, 'trennbar', ROUND).map((w) => {
    const i = Math.floor(Math.random() * 6)
    const form = forms[w.id]!.verb!.present[i]!
    const [verb, ...prefix] = form.split(' ')
    return {
      key: `trennbar:${w.id}:${i}`, generated: true,
      ex: { type: 'cloze', q: `${cap(PRON[i])} ___ heute … ${prefix.join(' ')}. (${w.de})`, answers: [verb], en: w.en,
        explain: `Separable: ${cap(PRON[i])} ${verb} … ${prefix.join(' ')} — the prefix goes to the end of the clause.` },
    }
  })
}

function kasus(words: Word[], _f: FormsMap, p: Progress): PracticeItem[] {
  const verbs = words.filter((w) => w.pos === 'verb' && w.verb?.case)
  const items: PracticeItem[] = verbs.map((w) => {
    const ex = w.examples.find((e) => e.en)
    return {
      key: `kasus:${w.id}`, generated: true,
      ex: { type: 'choice', q: `${w.de} + ___`, options: ['Akkusativ', 'Dativ'], answer: w.verb!.case === 'Dativ' ? 1 : 0,
        en: w.en, explain: ex ? `${ex.de} — ${ex.en}` : undefined },
    }
  })
  for (const v of VERB_PREP) {
    items.push({
      key: `kasus:${v.verb}-${v.prep}`, generated: true,
      ex: { type: 'choice', q: `${v.verb} ${v.prep} + ___`, options: ['Akkusativ', 'Dativ'], answer: v.kasus === 'Dat' ? 1 : 0,
        en: v.en, explain: v.ex.replace('___', v.prep) + ' — ' + v.exEn },
    })
  }
  const missed = new Set(drillProgress(p, 'kasus').results.slice(-60).filter((r) => !r[1]).map((r) => r[0]))
  const first = shuffle(items.filter((i) => missed.has(i.key))).slice(0, 5)
  return shuffle([...first, ...shuffle(items.filter((i) => !first.includes(i))).slice(0, ROUND - first.length)])
}

export const DRILL_BUILDERS: Record<DrillId, (w: Word[], f: FormsMap, p: Progress) => PracticeItem[]> = {
  artikel, plural, perfekt, trennbar, kasus,
}
