import { useState } from 'react'
import { useBack } from '../back'
import { play, speakSentence } from '../audio'
import type { PracticeItem } from '../grammar/types'
import type { Progress, TopicProgress } from '../store'
import type { Word } from '../types'
import { addToReview } from '../srs'
import { FAMILIES, familyWordId, type Family, type FamilyMember } from '../wordFamilies'
import Practice from './grammar/Practice'

interface Props {
  words: Word[]
  progress: Progress
  onProgress: (p: Progress) => void
  onPracticeChange: (active: boolean) => void
}

const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

const key = (f: Family) => `fam-${f.base}`

/** ab|schreiben with the prefix highlighted; inseparable prefixes are joined. */
function VerbParts({ m }: { m: FamilyMember }) {
  const rest = m.verb.slice(m.prefix.length)
  return (
    <span className="fam-verb">
      <span className={m.sep ? 'pre sep' : 'pre insep'}>{m.prefix}</span>
      {m.sep && <span className="bar">|</span>}
      {rest}
    </span>
  )
}

/** Two kinds of exercise per member: pick the verb for a meaning, and fill the prefix into a sentence. */
function buildRound(families: Family[], p: Progress, size = 16): PracticeItem[] {
  const items: PracticeItem[] = []
  const missed = new Set<string>()
  for (const f of families) {
    for (const r of (p.drills?.[key(f)]?.results ?? []).slice(-40)) if (!r[1]) missed.add(r[0])
  }
  for (const f of families) {
    for (const m of f.members) {
      const others = f.members.filter((x) => x.verb !== m.verb)
      // meaning → verb (distractors from the same family, so the prefix is what matters)
      const opts1 = shuffle([m.verb, ...shuffle(others).slice(0, 3).map((x) => x.verb)])
      items.push({
        key: `${f.base}:meaning:${m.verb}`, generated: false,
        ex: { type: 'choice', q: `„${m.en}“ = ___`, options: opts1, answer: opts1.indexOf(m.verb),
          en: m.ex + ' — ' + m.exEn, explain: `${m.verb} (${m.sep ? 'trennbar' : 'untrennbar'}), Perfekt: ${m.perfekt}` },
      })
      // sentence → prefix (never offer a prefix that would also be correct)
      const wrong = shuffle([...new Set(others.map((x) => x.prefix))].filter((x) => x !== m.prefix && !(m.alsoOk ?? []).includes(x))).slice(0, 3)
      const initial = m.gap.startsWith('___')
      const fmt = (x: string) => (initial ? x.charAt(0).toUpperCase() + x.slice(1) : x)
      const opts2 = shuffle([m.prefix, ...wrong]).map(fmt)
      items.push({
        // generated=true makes Practice show the English sentence as a hint before answering
        key: `${f.base}:gap:${m.verb}`, generated: true,
        ex: { type: 'choice', q: m.gap, options: opts2, answer: opts2.indexOf(fmt(m.prefix)), en: m.exEn,
          explain: m.sep ? `${m.verb} is separable: the prefix goes to the end (or joins the verb in the infinitive/Partizip).` : `${m.verb} is inseparable: the prefix always stays on the verb (Partizip without ge-: ${m.perfekt}).` },
      })
    }
  }
  const first = shuffle(items.filter((i) => missed.has(i.key)))
  const rest = shuffle(items.filter((i) => !missed.has(i.key)))
  return shuffle([...first.slice(0, Math.ceil(size / 3)), ...rest].slice(0, size))
}

/** Puts every verb of the family that isn't a card yet into today's reviews. */
function AddToCards({ family, byLemma, progress, onProgress }: {
  family: Family; byLemma: Map<string, Word>; progress: Progress; onProgress: (p: Progress) => void
}) {
  const ids = family.members.map((m) => familyWordId(m, byLemma))
  const missing = ids.filter((id) => !progress.cards[id])
  if (!missing.length) return <span className="muted small in-cards">✓ Alle {ids.length} Verben sind in deinen Karten</span>
  return (
    <button className="secondary" onClick={() => onProgress(addToReview(progress, missing, 'family'))}>
      + {missing.length === ids.length ? `Alle ${ids.length}` : `${missing.length} weitere`} zu meinen Karten
    </button>
  )
}

function accuracy(tp?: TopicProgress): number | null {
  const last = tp?.results.slice(-30) ?? []
  return last.length < 5 ? null : last.reduce((s, r) => s + r[1], 0) / last.length
}

export default function WordFamilies({ words, progress, onProgress, onPracticeChange }: Props) {
  const [open, setOpen] = useState<string | null>(null)
  const [round, setRound] = useState<{ families: Family[]; items: PracticeItem[]; n: number } | null>(null)
  const stop = () => { setRound(null); onPracticeChange(false) }
  useBack(!!round, stop)
  const byDe = new Map(words.map((w) => [w.de, w]))

  const start = (families: Family[]) => {
    onPracticeChange(true)
    setRound({ families, items: buildRound(families, progress), n: (round?.n ?? 0) + 1 })
  }

  if (round) {
    return (
      <Practice key={round.n} title={round.families.length === 1 ? `Familie „${round.families[0].base}“` : 'Wortfamilien'}
        items={round.items} instant
        onResult={(k, ok) => {
          const fam = FAMILIES.find((f) => k.startsWith(f.base + ':'))!
          const tp = progress.drills?.[key(fam)] ?? { results: [] }
          const results = [...tp.results, [k, ok ? 1 : 0, Date.now()] as [string, 0 | 1, number]].slice(-200)
          onProgress({ ...progress, drills: { ...progress.drills, [key(fam)]: { ...tp, results } } })
        }}
        onExit={stop}
        onAgain={() => start(round.families)} />
    )
  }

  return (
    <div>
      <p className="muted small">
        Ein Grundverb, viele Bedeutungen: <b className="pre sep">ab</b>|schreiben ist <b>trennbar</b> (Ich schreibe … ab),
        <b className="pre insep"> be</b>schreiben ist <b>untrennbar</b> (Partizip ohne ge-).
      </p>
      <button className="primary wide" onClick={() => start(FAMILIES)}>Alle Familien üben</button>
      <ul className="family-list">
        {FAMILIES.map((f) => {
          const acc = accuracy(progress.drills?.[key(f)])
          const isOpen = open === f.base
          return (
            <li key={f.base} className="card">
              <div className="family-head" onClick={() => setOpen(isOpen ? null : f.base)}>
                <div>
                  <div className="family-base">{f.base} <span className="muted small">{f.en}</span></div>
                  <div className="muted small">{f.members.map((m) => m.verb).join(' · ')}</div>
                </div>
                <span className="muted small">{acc === null ? `${f.members.length} Verben` : `${Math.round(acc * 100)}%`}</span>
              </div>
              {isOpen && (
                <div className="family-body">
                  <table>
                    <tbody>
                      {f.members.map((m) => {
                        const w = byDe.get(m.verb)
                        return (
                          <tr key={m.verb}>
                            <td>
                              <button className="icon" title="Aussprache" onClick={() => play(m.verb, w?.audio)}>🔊</button>
                            </td>
                            <td>
                              <VerbParts m={m} />
                              <div className="muted small">{m.perfekt}{w ? ` · ${w.level}` : ''}</div>
                            </td>
                            <td>
                              <div>{m.en}</div>
                              <div className="fam-ex" onClick={() => speakSentence(m.ex)}>„{m.ex}“</div>
                              <div className="muted small">{m.exEn}</div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                  <div className="btn-row">
                    <button className="primary" onClick={() => start([f])}>„{f.base}“ üben</button>
                    <AddToCards family={f} byLemma={byDe} progress={progress} onProgress={onProgress} />
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
