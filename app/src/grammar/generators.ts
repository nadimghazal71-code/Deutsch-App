import type { FormsMap, Word } from '../types'
import type { GeneratorId, PracticeItem } from './types'
import { VERB_PREP } from './verbPrep'

export interface GapSentence { q: string; a: string; en: string; tid?: number }
export type SentenceBank = Record<'konnektoren' | 'adverbien' | 'relativ', GapSentence[]>

export interface GenContext { words: Word[]; forms: FormsMap; sents: SentenceBank | null }

type Rng = () => number
const pick = <T,>(arr: T[], rng: Rng): T => arr[Math.floor(rng() * arr.length)]
function sample<T>(arr: T[], n: number, rng: Rng): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const shuffleOptions = (correct: string, distractors: string[], rng: Rng) => {
  const options = sample([correct, ...distractors], distractors.length + 1, rng)
  return { options, answer: options.indexOf(correct) }
}

const PRON_SHOW = ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie']

// ---------------------------------------------------------------- word pools (built once)
interface Pools {
  verbs: Word[]; strongVerbs: Word[]; nouns: Word[]; weakNouns: Word[]; strongMasc: Word[]; adjectives: Word[]
}
let pools: Pools | null = null

function getPools({ words, forms }: GenContext): Pools {
  if (pools) return pools
  const core = (w: Word) => w.level !== 'B2+' && w.tatoeba > 5
  const byFreq = (a: Word, b: Word) => b.tatoeba - a.tatoeba
  const verbs = words
    .filter((w) => w.pos === 'verb' && core(w) && !w.de.includes(' ') && !w.verb?.separable && !w.verb?.reflexive)
    .filter((w) => { const t = forms[w.id]?.verb; return t && t.preterite.every(Boolean) && t.present.every(Boolean) })
    .sort(byFreq).slice(0, 250)
  const nouns = words
    .filter((w) => w.pos === 'noun' && core(w) && w.article && !w.pluralOnly && !w.regions?.length)
    .filter((w) => { const t = forms[w.id]?.noun; return t && t.sg.every(Boolean) && t.pl.every(Boolean) })
    .sort(byFreq).slice(0, 400)
  const weakNouns = nouns.filter((w) => {
    const t = forms[w.id]!.noun!
    const akk = t.sg[NOUN_IDX[1]]!
    return w.article === 'der' && akk !== t.sg[0] && /n$/.test(akk)
  })
  const strongMasc = nouns.filter((w) => w.article === 'der' && forms[w.id]!.noun!.sg[NOUN_IDX[1]] === w.de).slice(0, 80)
  const adjectives = words
    .filter((w) => w.pos === 'adj' && w.adj && core(w) && /^[a-zäöüß]+$/.test(w.de))
    .filter((w) => !/(el|er|e|a|o)$/.test(w.de) && !['hoch', 'viel', 'wenig', 'ganz', 'egal', 'kaputt', 'allein', 'schuld'].includes(w.de))
    .sort(byFreq).slice(0, 60)
  pools = { verbs, strongVerbs: verbs.filter((w) => w.verb?.strong), nouns, weakNouns, strongMasc, adjectives }
  return pools
}

// ---------------------------------------------------------------- sentence-bank generators
const SUB_CONFUSABLE: Record<string, string[]> = {
  wenn: ['als', 'falls', 'nachdem', 'sobald', 'während', 'ob'], als: ['wenn', 'nachdem', 'während', 'falls', 'sobald'],
  falls: ['wenn', 'ob'], nachdem: ['als', 'wenn', 'sobald', 'seit', 'seitdem'], sobald: ['wenn', 'als', 'nachdem'],
  während: ['als', 'wenn', 'obwohl', 'seit', 'seitdem'], weil: ['da'], obwohl: ['während'], dass: ['ob', 'damit', 'sodass'],
  ob: ['dass', 'wenn', 'falls'], damit: ['dass', 'sodass'], sodass: ['damit', 'dass'], bevor: ['bis'], bis: ['bevor'],
  seit: ['seitdem', 'nachdem', 'als', 'während'], seitdem: ['seit', 'nachdem', 'als', 'während'],
}
const SUBS = ['weil', 'obwohl', 'dass', 'wenn', 'als', 'ob', 'damit', 'bevor', 'nachdem', 'während', 'seit', 'bis', 'falls', 'sobald']
const ADVS = ['deshalb', 'trotzdem', 'sonst', 'außerdem', 'stattdessen']
const ADV_SYNONYMS: Record<string, string[]> = { deshalb: ['deswegen', 'darum'], deswegen: ['deshalb', 'darum'] }
const RELS = ['der', 'die', 'das', 'den', 'dem', 'denen', 'deren', 'dessen']

function fromBank(kind: keyof SentenceBank, ctx: GenContext, rng: Rng): PracticeItem | null {
  const bank = ctx.sents?.[kind]
  if (!bank?.length) return null
  const s = pick(bank, rng)
  const correct = s.a.toLowerCase()
  const initial = s.q.startsWith('___')
  let pool: string[]
  if (kind === 'konnektoren') pool = SUBS.filter((c) => c !== correct && !(SUB_CONFUSABLE[correct] ?? []).includes(c))
  else if (kind === 'adverbien') pool = ADVS.filter((c) => c !== correct && !(ADV_SYNONYMS[correct] ?? []).includes(c))
  else pool = RELS.filter((c) => c !== correct)
  const fmt = (x: string) => (initial ? cap(x) : x)
  const { options, answer } = shuffleOptions(fmt(correct), sample(pool, 3, rng).map(fmt), rng)
  return {
    key: `gen:${kind}:${s.tid ?? s.q}`, generated: true,
    ex: { type: 'choice', q: s.q, options, answer, en: s.en,
      explain: kind === 'relativ' ? 'Gender/number from the noun before the comma; case from its role in the relative clause.' : undefined },
  }
}

// ---------------------------------------------------------------- verb forms
function praeteritum(ctx: GenContext, rng: Rng): PracticeItem | null {
  const p = getPools(ctx)
  const v = rng() < 0.7 && p.strongVerbs.length ? pick(p.strongVerbs, rng) : pick(p.verbs, rng)
  if (!v) return null
  const i = Math.floor(rng() * 6)
  const ans = ctx.forms[v.id]!.verb!.preterite[i]!
  return {
    key: `gen:prät:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ … (${v.de}, Präteritum)`, answers: [ans], en: `${v.de} = ${v.en}`,
      explain: v.verb?.strong ? `${v.de} is irregular: ${v.verb.prat ?? ans}` : 'Regular: stem + -te + ending.' },
  }
}

const HATTE = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten']
const WAR = ['war', 'warst', 'war', 'waren', 'wart', 'waren']

function plusquamperfekt(ctx: GenContext, rng: Rng): PracticeItem | null {
  const verbs = getPools(ctx).verbs.filter((v) => v.verb?.pp && (v.verb.aux === 'hat' || v.verb.aux === 'ist'))
  if (!verbs.length) return null
  const v = pick(verbs, rng)
  const i = Math.floor(rng() * 6)
  const aux = (v.verb!.aux === 'ist' ? WAR : HATTE)[i]
  return {
    key: `gen:pqp:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ (${v.de}, Plusquamperfekt)`, answers: [`${aux} ${v.verb!.pp}`],
      en: `${v.de} = ${v.en}`, explain: `${v.verb!.aux === 'ist' ? 'sein' : 'haben'} (Präteritum) + Partizip II.` },
  }
}

const K2_OWN = ['sein', 'haben', 'werden', 'können', 'müssen', 'dürfen', 'sollen', 'wollen', 'wissen', 'geben', 'kommen', 'gehen']
const WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden']

function konjunktiv2(ctx: GenContext, rng: Rng): PracticeItem | null {
  const i = Math.floor(rng() * 6)
  if (rng() < 0.6) {
    const w = ctx.words.find((x) => x.id === pick(K2_OWN, rng) && x.pos === 'verb')
    const t = w && ctx.forms[w.id]?.verb
    const ans = t?.subj2[i]
    if (w && ans) {
      return { key: `gen:k2:${w.id}:${i}`, generated: true,
        ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ … (${w.de}, Konjunktiv II)`, answers: [ans], en: `${w.de} = ${w.en}` } }
    }
  }
  const v = pick(getPools(ctx).verbs.filter((x) => !K2_OWN.includes(x.de)), rng)
  if (!v) return null
  return { key: `gen:k2w:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ das gern ${v.de}. (würde + Infinitiv)`, answers: [WUERDE[i]], en: `${v.de} = ${v.en}` } }
}

const PASSIV_TENSES = [
  { name: 'Präsens', f: (pp: string, pl: boolean) => `${pl ? 'werden' : 'wird'} ${pp}` },
  { name: 'Präteritum', f: (pp: string, pl: boolean) => `${pl ? 'wurden' : 'wurde'} ${pp}` },
  { name: 'Perfekt', f: (pp: string, pl: boolean) => `${pl ? 'sind' : 'ist'} ${pp} worden` },
  { name: 'mit „müssen“', f: (pp: string, pl: boolean) => `${pl ? 'müssen' : 'muss'} ${pp} werden` },
]

function passiv(ctx: GenContext, rng: Rng): PracticeItem | null {
  const verbs = getPools(ctx).verbs.filter((v) => v.verb?.transitive && v.verb.pp && v.verb.aux === 'hat')
  if (!verbs.length) return null
  const v = pick(verbs, rng)
  const t = pick(PASSIV_TENSES, rng)
  const pl = rng() < 0.4
  return { key: `gen:passiv:${v.id}:${t.name}:${pl}`, generated: true,
    ex: { type: 'cloze', q: `${pl ? 'Die Sachen' : 'Das'} ___ . (${v.de}, Passiv ${t.name})`, answers: [t.f(v.verb!.pp!, pl)],
      en: `${v.de} = ${v.en}`, explain: 'Verb forms in order: werden-form … Partizip II (… worden / werden).' } }
}

// ---------------------------------------------------------------- noun phrases
const CASES = ['Nom', 'Akk', 'Dat', 'Gen'] as const
/** forms.json noun tables are ordered Nom, Gen, Dat, Akk; map from the Nom/Akk/Dat/Gen order used here. */
const NOUN_IDX = [0, 3, 2, 1]
type G = 'm' | 'f' | 'n' | 'pl'
const DEF: Record<G, string[]> = { m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'], pl: ['die', 'die', 'den', 'der'] }
const INDEF: Record<G, string[]> = { m: ['ein', 'einen', 'einem', 'eines'], f: ['eine', 'eine', 'einer', 'einer'], n: ['ein', 'ein', 'einem', 'eines'], pl: ['keine', 'keine', 'keinen', 'keiner'] }
const END_DEF: Record<G, string[]> = { m: ['e', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['e', 'e', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] }
const END_INDEF: Record<G, string[]> = { m: ['er', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['es', 'es', 'en', 'en'], pl: ['en', 'en', 'en', 'en'] }
const END_NONE_PL = ['e', 'e', 'en', 'er']
const GENDER: Record<string, G> = { der: 'm', die: 'f', das: 'n' }
const FRAMES = [
  (np: string, pl: boolean) => `${pl ? 'Das sind' : 'Das ist'} ${np}.`,
  (np: string) => `Ich sehe ${np}.`,
  (np: string) => `Wir sprechen von ${np}.`,
  (np: string) => `Das ist die Farbe ${np}.`,
]

function adjektiv(ctx: GenContext, rng: Rng): PracticeItem | null {
  const p = getPools(ctx)
  if (!p.nouns.length || !p.adjectives.length) return null
  const n = pick(p.nouns, rng)
  const a = pick(p.adjectives, rng)
  const t = ctx.forms[n.id]!.noun!
  const c = Math.floor(rng() * 4)
  const plural = rng() < 0.3 && t.pl[0] !== t.sg[0] // skip plurals identical to the singular (das Leben)
  const g: G = plural ? 'pl' : GENDER[n.article!]
  const kind = plural ? pick(['def', 'indef', 'none'] as const, rng) : pick(['def', 'indef'] as const, rng)
  const art = kind === 'def' ? DEF[g][c] : kind === 'indef' ? INDEF[g][c] : ''
  const end = kind === 'def' ? END_DEF[g][c] : kind === 'indef' ? END_INDEF[g][c] : END_NONE_PL[c]
  const noun = plural ? t.pl[NOUN_IDX[c]]! : t.sg[NOUN_IDX[c]]!
  const np =`${art ? art + ' ' : ''}___ ${noun}`
  const label = `${CASES[c]}, ${plural ? 'Plural' : n.article}${kind === 'none' ? ', ohne Artikel' : ''}`
  return { key: `gen:adj:${n.id}:${a.id}:${c}:${kind}:${plural}`, generated: true,
    ex: { type: 'cloze', q: `${FRAMES[c](np, plural)} (${a.de})`, answers: [a.de + end], hint: label,
      en: `${a.de} = ${a.en}; ${n.de} = ${n.en}`,
      explain: `${label} → -${end}` } }
}

function genitiv(ctx: GenContext, rng: Rng): PracticeItem | null {
  const nouns = getPools(ctx).nouns
  if (!nouns.length) return null
  const n = pick(nouns, rng)
  const t = ctx.forms[n.id]!.noun!
  const plural = rng() < 0.25 && t.pl[0] !== t.sg[0]
  const g: G = plural ? 'pl' : GENDER[n.article!]
  const indef = !plural && rng() < 0.4
  const art = (indef ? INDEF : DEF)[g][3]
  const noun = plural ? t.pl[NOUN_IDX[3]]! : t.sg[NOUN_IDX[3]]!
  const frame = pick(['Das ist die Farbe ___.', 'Wir sprechen über den Preis ___.', 'Ich kenne den Namen ___.'], rng)
  const base = plural ? `die ${t.pl[0]}` : `${indef ? INDEF[g][0] : n.article} ${n.de}`
  return { key: `gen:gen:${n.id}:${plural}:${indef}`, generated: true,
    ex: { type: 'cloze', q: `${frame} (${base})`, answers: [`${art} ${noun}`], en: `${n.de} = ${n.en}`,
      explain: g === 'm' || g === 'n' ? 'Masculine/neuter: des/eines + noun with -(e)s.' : 'Feminine/plural: der/einer, noun unchanged.' } }
}

const ND_FRAMES = [
  { c: 1, f: (x: string) => `Ich kenne ${x} gut.`, art: 'den' },
  { c: 2, f: (x: string) => `Wir helfen ${x}.`, art: 'dem' },
  { c: 3, f: (x: string) => `Das ist die Idee ${x}.`, art: 'des' },
]

function ndeklination(ctx: GenContext, rng: Rng): PracticeItem | null {
  const p = getPools(ctx)
  const useWeak = rng() < 0.75 || !p.strongMasc.length
  const list = useWeak ? p.weakNouns : p.strongMasc
  if (!list.length) return null
  const n = pick(list, rng)
  const fr = pick(ND_FRAMES, rng)
  const ans = ctx.forms[n.id]!.noun!.sg[NOUN_IDX[fr.c]]!
  return { key: `gen:nd:${n.id}:${fr.c}`, generated: true,
    ex: { type: 'cloze', q: `${fr.f(`${fr.art} ___`)} (der ${n.de})`, answers: [ans], en: `${n.de} = ${n.en}`,
      explain: useWeak ? `${n.de} belongs to the n-Deklination → ${ans}.` : `${n.de} is not weak — only the Genitiv adds -(e)s.` } }
}

const PREPS = ['auf', 'an', 'über', 'für', 'mit', 'von', 'nach', 'um', 'bei', 'zu', 'vor', 'in']

function verbprep(_ctx: GenContext, rng: Rng): PracticeItem | null {
  const v = pick(VERB_PREP, rng)
  const initial = v.ex.startsWith('___')
  const fmt = (x: string) => (initial ? cap(x) : x)
  const { options, answer } = shuffleOptions(fmt(v.prep), sample(PREPS.filter((p) => p !== v.prep), 3, rng).map(fmt), rng)
  return { key: `gen:vp:${v.verb}:${v.prep}`, generated: true,
    ex: { type: 'choice', q: v.ex, options, answer, en: v.exEn, explain: `${v.verb} ${v.prep} + ${v.kasus} (${v.en})` } }
}

// ---------------------------------------------------------------- A1 / A2 generators
const basic = (w: Word) => w.level === 'A1' || w.level === 'A2'
const HABE = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben']
const BIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind']

function verbById(ctx: GenContext, id: string) {
  const w = ctx.words.find((x) => x.id === id && x.pos === 'verb')
  return w && ctx.forms[w.id]?.verb ? { w, t: ctx.forms[w.id]!.verb! } : null
}

function praesens(ctx: GenContext, rng: Rng): PracticeItem | null {
  const p = getPools(ctx)
  const pool = p.verbs.filter(basic)
  // half of the time pick a verb whose du-form changes its vowel (sprechen → sprichst)
  const changing = pool.filter((v) => {
    const t = ctx.forms[v.id]!.verb!
    return !t.present[1]!.startsWith(t.present[0]!.replace(/e$/, ''))
  })
  const v = rng() < 0.5 && changing.length ? pick(changing, rng) : pick(pool.length ? pool : p.verbs, rng)
  if (!v) return null
  const i = Math.floor(rng() * 6)
  const ans = ctx.forms[v.id]!.verb!.present[i]!
  return { key: `gen:präs:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ … (${v.de})`, answers: [ans], en: `${v.de} = ${v.en}` } }
}

function perfekt(ctx: GenContext, rng: Rng): PracticeItem | null {
  const pool = ctx.words.filter((w) => w.pos === 'verb' && w.verb?.pp && (w.verb.aux === 'hat' || w.verb.aux === 'ist')
    && !w.verb.reflexive && w.level !== 'B2+' && w.tatoeba > 10 && !w.de.includes(' '))
  if (!pool.length) return null
  const v = pick(pool, rng)
  const i = Math.floor(rng() * 6)
  const aux = (v.verb!.aux === 'ist' ? BIN : HABE)[i]
  return { key: `gen:perf:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ (${v.de}, Perfekt)`, answers: [`${aux} ${v.verb!.pp}`], en: `${v.de} = ${v.en}`,
      explain: v.verb!.aux === 'ist' ? 'sein: movement or change of state.' : 'haben: most verbs.' } }
}

const MODALS = ['können', 'müssen', 'wollen', 'dürfen', 'sollen']

function modal(ctx: GenContext, rng: Rng): PracticeItem | null {
  const m = verbById(ctx, pick(MODALS, rng))
  if (!m) return null
  const i = Math.floor(rng() * 6)
  const ans = m.t.present[i]!
  return { key: `gen:modal:${m.w.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ heute … (${m.w.de})`, answers: [ans], en: `${m.w.de} = ${m.w.en}` } }
}

const PRAET_MODAL = ['sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'sollen']

function praetModal(ctx: GenContext, rng: Rng): PracticeItem | null {
  const m = verbById(ctx, pick(PRAET_MODAL, rng))
  if (!m) return null
  const i = Math.floor(rng() * 6)
  const ans = m.t.preterite[i]!
  return { key: `gen:prätm:${m.w.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `Gestern ___ ${PRON_SHOW[i]} … (${m.w.de}, Präteritum)`, answers: [ans], en: `${m.w.de} = ${m.w.en}` } }
}

function imperativ(ctx: GenContext, rng: Rng): PracticeItem | null {
  const pool = getPools(ctx).verbs.filter((v) => basic(v) && ctx.forms[v.id]!.verb!.imperative.every(Boolean))
  if (!pool.length) return null
  const v = pick(pool, rng)
  const t = ctx.forms[v.id]!.verb!
  const who = pick(['du', 'ihr', 'Sie'] as const, rng)
  let answers: string[]
  if (who === 'du') {
    const f = t.imperative[0]!
    answers = /e$/.test(f) ? [f] : [f, f + 'e'] // mach / mache
  } else if (who === 'ihr') answers = [t.imperative[1]!]
  else answers = [v.de]
  return { key: `gen:imp:${v.id}:${who}`, generated: true,
    ex: { type: 'cloze', q: who === 'Sie' ? `___ Sie bitte …! (${v.de})` : `(${who}) ___ bitte …! (${v.de})`, answers,
      en: `${v.de} = ${v.en}`, explain: who === 'du' ? 'du-form without -st (a→ä disappears, e→i stays).' : who === 'ihr' ? 'ihr-form without ihr.' : 'Infinitive + Sie.' } }
}

const PRON_AKK: Record<string, string> = { ich: 'mich', du: 'dich', er: 'ihn', sie: 'sie', es: 'es', wir: 'uns', ihr: 'euch' }
const PRON_DAT: Record<string, string> = { ich: 'mir', du: 'dir', er: 'ihm', sie: 'ihr', es: 'ihm', wir: 'uns', ihr: 'euch' }
const KEIN: Record<G, string[]> = { m: ['kein', 'keinen', 'keinem', 'keines'], f: ['keine', 'keine', 'keiner', 'keiner'], n: ['kein', 'kein', 'keinem', 'keines'], pl: ['keine', 'keine', 'keinen', 'keiner'] }

function articleDrill(ctx: GenContext, rng: Rng, c: 1 | 2): PracticeItem | null {
  const nouns = getPools(ctx).nouns.filter(basic)
  if (rng() < 0.25) { // personal pronoun
    const [nom, obj] = pick(Object.entries(c === 1 ? PRON_AKK : PRON_DAT), rng)
    const q = c === 1 ? `Ich kenne ___ schon lange. (${nom})` : `Kannst du ___ helfen? (${nom})`
    return { key: `gen:pron${c}:${nom}`, generated: true, ex: { type: 'cloze', q, answers: [obj], en: c === 1 ? 'kennen + Akkusativ' : 'helfen + Dativ' } }
  }
  if (!nouns.length) return null
  const n = pick(nouns, rng)
  const t = ctx.forms[n.id]!.noun!
  const plural = rng() < 0.25 && t.pl[0] !== t.sg[0]
  const g: G = plural ? 'pl' : GENDER[n.article!]
  const kind = plural ? pick(['def', 'kein'] as const, rng) : pick(['def', 'indef', 'kein'] as const, rng)
  const table = kind === 'def' ? DEF : kind === 'indef' ? INDEF : KEIN
  const nounForm = plural ? t.pl[NOUN_IDX[c]]! : t.sg[NOUN_IDX[c]]!
  const base = kind === 'def' ? (plural ? 'die' : n.article) : kind === 'indef' ? INDEF[g][0] : KEIN[g][0]
  // frames that make sense with (almost) any noun
  const q = c === 1 ? `Ich suche ___ ${nounForm}. (${base})` : `Was machst du mit ___ ${nounForm}? (${base})`
  return { key: `gen:art${c}:${n.id}:${kind}:${plural}`, generated: true,
    ex: { type: 'cloze', q, answers: [table[g][c]], en: `${n.de} = ${n.en}`,
      explain: c === 1 ? 'Akkusativ: only masculine changes (den/einen/keinen).' : 'Dativ: dem/der/dem/den (+n in the plural).' } }
}

const POSS: Record<string, string> = { ich: 'mein', du: 'dein', er: 'sein', sie: 'ihr', wir: 'unser', ihr: 'euer', Sie: 'Ihr' }
const POSS_END: Record<G, string[]> = { m: ['', 'en'], f: ['e', 'e'], n: ['', ''], pl: ['e', 'e'] }

function possessiv(ctx: GenContext, rng: Rng): PracticeItem | null {
  const nouns = getPools(ctx).nouns.filter(basic)
  if (!nouns.length) return null
  const n = pick(nouns, rng)
  const owner = pick(Object.keys(POSS), rng)
  const c = rng() < 0.5 ? 0 : 1
  const g: G = GENDER[n.article!]
  let stem = POSS[owner]
  const end = POSS_END[g][c]
  if (stem === 'euer' && end) stem = 'eur'
  const q = c === 0 ? `Das ist ___ ${n.de}. (${owner})` : `Ich suche ___ ${n.de}. (${owner})`
  return { key: `gen:poss:${n.id}:${owner}:${c}`, generated: true,
    ex: { type: 'cloze', q, answers: [stem + end], en: `${n.de} = ${n.en}`, explain: `${c === 0 ? 'Nominativ' : 'Akkusativ'}, ${n.article} → same endings as ein/kein.` } }
}

function komparativ(ctx: GenContext, rng: Rng): PracticeItem | null {
  const pool = ctx.words.filter((w) => w.pos === 'adj' && w.adj?.comp && w.adj.sup && basic(w) && w.tatoeba > 20
    && /^am \S+$/.test(w.adj.sup))
  if (!pool.length) return null
  const a = pick(pool, rng)
  if (rng() < 0.55) {
    return { key: `gen:komp:${a.id}`, generated: true,
      ex: { type: 'cloze', q: `Das ist ___ als gestern. (${a.de})`, answers: [a.adj!.comp], en: `${a.de} = ${a.en}`, explain: `${a.de} – ${a.adj!.comp} – ${a.adj!.sup}` } }
  }
  return { key: `gen:sup:${a.id}`, generated: true,
    ex: { type: 'cloze', q: `Das ist hier am ___. (${a.de})`, answers: [a.adj!.sup!.replace(/^am /, '')], en: `${a.de} = ${a.en}`, explain: `${a.de} – ${a.adj!.comp} – ${a.adj!.sup}` } }
}

function trennbar(ctx: GenContext, rng: Rng): PracticeItem | null {
  const pool = ctx.words.filter((w) => w.pos === 'verb' && w.verb?.separable && !w.verb.reflexive && w.level !== 'B2+'
    && !w.de.includes(' ') && w.tatoeba > 10 && ctx.forms[w.id]?.verb?.present.every((x) => x && x.split(' ').length === 2))
  if (!pool.length) return null
  const v = pick(pool, rng)
  const i = Math.floor(rng() * 6)
  const [verb, prefix] = ctx.forms[v.id]!.verb!.present[i]!.split(' ')
  return { key: `gen:trenn:${v.id}:${i}`, generated: true,
    ex: { type: 'cloze', q: `${cap(PRON_SHOW[i])} ___ heute … ${prefix}. (${v.de})`, answers: [verb], en: `${v.de} = ${v.en}`,
      explain: 'Separable verb: stem in position 2, prefix at the end.' } }
}

export const GENERATORS: Record<GeneratorId, (ctx: GenContext, rng: Rng) => PracticeItem | null> = {
  konnektoren: (c, r) => fromBank('konnektoren', c, r),
  adverbien: (c, r) => fromBank('adverbien', c, r),
  relativ: (c, r) => fromBank('relativ', c, r),
  praeteritum, plusquamperfekt, konjunktiv2, passiv, adjektiv, genitiv, ndeklination, verbprep,
  praesens, perfekt, modal, praetModal, imperativ, possessiv, komparativ, trennbar,
  akkusativ: (c, r) => articleDrill(c, r, 1),
  dativ: (c, r) => articleDrill(c, r, 2),
}
