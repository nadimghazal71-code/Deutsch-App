import { useEffect, useMemo, useRef, useState } from 'react'
import { speakSentence } from '../../audio'
import { correctAnswer, isCorrect } from '../../grammar/engine'
import type { Exercise, PracticeItem } from '../../grammar/types'
import Confetti from '../Confetti'

interface Props {
  title: string
  items: PracticeItem[]
  onResult: (key: string, ok: boolean) => void
  onExit: () => void
  onAgain: () => void
  /** Check a multiple-choice answer as soon as it is tapped (fast drills). */
  instant?: boolean
}

function Gap({ q, fill, state }: { q: string; fill?: string; state?: 'ok' | 'bad' }) {
  const [a, b] = q.split('___')
  if (b === undefined) return <span>{q}</span>
  return <span>{a}<span className={`gap ${state ?? ''}`}>{fill || '  '}</span>{b}</span>
}

/** Fill the gap(s) of a sentence with the correct answer, for reading aloud / display. */
const solved = (ex: Exercise) =>
  ex.type === 'order' ? correctAnswer(ex)
    : ex.type === 'transform' ? ex.answers[0]
      : ex.q.replace('___', correctAnswer(ex)).replace(/\s*\([^)]*\)\s*$/, '')

export default function Practice({ title, items, onResult, onExit, onAgain, instant = false }: Props) {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState<string>('')
  const [choice, setChoice] = useState<number | null>(null)
  const [placed, setPlaced] = useState<number[]>([])
  const [checked, setChecked] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const item = items[i]
  const ex = item?.ex
  const itemKey = item?.key ?? ''
  // order exercise: shuffled chip order, deterministic per item (seeded by its key)
  const chips = useMemo(() => {
    if (ex?.type !== 'order') return []
    let seed = 0
    for (const ch of itemKey) seed = (seed * 31 + ch.charCodeAt(0)) | 0
    const rand = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
    const idx = ex.words.map((_, k) => k)
    for (let k = idx.length - 1; k > 0; k--) {
      const j = Math.floor(rand() * (k + 1));
      [idx[k], idx[j]] = [idx[j], idx[k]]
    }
    // never show the solution already in order
    if (idx.every((v, k) => v === k) && idx.length > 1) [idx[0], idx[1]] = [idx[1], idx[0]]
    return idx
  }, [ex, itemKey])

  useEffect(() => { inputRef.current?.focus() }, [i])

  if (!item) {
    const pct = Math.round((score / Math.max(1, items.length)) * 100)
    return (
      <div className="session done-screen">
        {pct >= 70 && <Confetti />}
        <div className="big-emoji">{pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div>
        <h2>{score} / {items.length} richtig</h2>
        <p className="muted">{title}</p>
        <button className="primary" onClick={onAgain}>Noch eine Runde</button>
        <button className="secondary" onClick={onExit}>Zurück zum Thema</button>
      </div>
    )
  }

  const check = (picked: number | null = choice) => {
    if (checked !== null) return
    let ok = false
    if (ex.type === 'choice') { if (picked === null) return; ok = isCorrect(ex, picked) }
    else if (ex.type === 'order') { if (placed.length !== ex.words.length) return; ok = isCorrect(ex, placed.map((k) => ex.words[k])) }
    else { if (!answer.trim()) return; ok = isCorrect(ex, answer) }
    setChecked(ok)
    if (ok) setScore((s) => s + 1)
    onResult(item.key, ok)
  }

  const next = () => {
    setI(i + 1); setAnswer(''); setChoice(null); setPlaced([]); setChecked(null)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); if (checked === null) check(); else next() }
  }

  const ready = ex.type === 'choice' ? choice !== null : ex.type === 'order' ? placed.length === ex.words.length : !!answer.trim()

  return (
    <div className="session" onKeyDown={onKey}>
      <div className="session-bar">
        <button className="link" onClick={onExit}>✕ Beenden</button>
        <div className="progress"><div style={{ width: `${(i / items.length) * 100}%` }} /></div>
        <span className="muted">{i + 1}/{items.length}</span>
      </div>

      <div className="card exercise">
        <div className="ex-kind muted small">
          {ex.type === 'choice' ? 'Wähle die richtige Antwort' : ex.type === 'cloze' ? 'Ergänze die Lücke'
            : ex.type === 'order' ? 'Bring die Wörter in die richtige Reihenfolge' : 'Forme den Satz um'}
          {item.generated && <span className="badge muted">Übung</span>}
        </div>

        {ex.type === 'choice' && (
          <>
            <p className="ex-q"><Gap q={ex.q} fill={choice !== null ? ex.options[choice] : undefined}
              state={checked === null ? undefined : checked ? 'ok' : 'bad'} /></p>
            {item.generated && ex.en && <p className="muted small">„{ex.en}“</p>}
            <div className="options">
              {ex.options.map((o, k) => (
                <button key={k} disabled={checked !== null}
                  className={`option ${choice === k ? 'sel' : ''} ${checked !== null && k === ex.answer ? 'right' : ''} ${checked === false && choice === k ? 'wrong' : ''}`}
                  onClick={() => { setChoice(k); if (instant) check(k) }}>{o}</button>
              ))}
            </div>
          </>
        )}

        {ex.type === 'cloze' && (
          <>
            <p className="ex-q"><Gap q={ex.q} fill={answer} state={checked === null ? undefined : checked ? 'ok' : 'bad'} /></p>
            {ex.hint && <p className="muted small">Hinweis: {ex.hint}</p>}
            <input ref={inputRef} className="answer-input wide-input" value={answer} disabled={checked !== null}
              onChange={(e) => setAnswer(e.target.value)} placeholder="Antwort…"
              autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          </>
        )}

        {ex.type === 'transform' && (
          <>
            <p className="ex-q">{ex.prompt}</p>
            <input ref={inputRef} className="answer-input wide-input" value={answer} disabled={checked !== null}
              onChange={(e) => setAnswer(e.target.value)} placeholder="Neuer Satz…"
              autoCapitalize="sentences" autoCorrect="off" spellCheck={false} />
          </>
        )}

        {ex.type === 'order' && (
          <>
            <div className={`order-line ${checked === null ? '' : checked ? 'ok' : 'bad'}`}>
              {placed.map((k, pos) => (
                <button key={pos} className="chip placed" disabled={checked !== null}
                  onClick={() => setPlaced((cur) => cur.filter((_, p) => p !== pos))}>{ex.words[k]}</button>
              ))}
              {placed.length > 0 && <span className="end-punct">{ex.end}</span>}
            </div>
            <div className="chip-pool">
              {chips.map((k) => (
                <button key={k} className="chip" disabled={placed.includes(k) || checked !== null}
                  onClick={() => setPlaced((cur) => (cur.includes(k) ? cur : [...cur, k]))}>{ex.words[k]}</button>
              ))}
            </div>
          </>
        )}

        {checked !== null && (
          <div className={`feedback ${checked ? 'ok' : 'bad'}`}>
            <div className="fb-head">{checked ? '✓ Richtig!' : '✗ Leider falsch'}</div>
            <div className="fb-answer">
              <button className="icon" title="Vorlesen" onClick={() => speakSentence(solved(ex))}>🔊</button>
              <span>{solved(ex)}</span>
            </div>
            {ex.en && !(item.generated && ex.type === 'choice') && <div className="muted">{ex.en}</div>}
            {ex.explain && <div className="explain">💡 {ex.explain}</div>}
          </div>
        )}
      </div>

      <div className="answer-bar">
        {checked === null
          ? <button className="primary wide" disabled={!ready} onClick={() => check()}>Prüfen</button>
          : <button className="primary wide" onClick={next}>Weiter</button>}
      </div>
    </div>
  )
}
