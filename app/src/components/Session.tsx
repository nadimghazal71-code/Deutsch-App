import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { play } from '../audio'
import { headword } from '../data'
import {
  directionFor, dueIds, LEARN_AHEAD_MS, newWordsForToday, previewIntervals, rate, Rating, State, type Grade,
} from '../srs'
import type { Progress } from '../store'
import type { Word } from '../types'
import { useNow } from '../useNow'
import Confetti from './Confetti'
import WordDetails, { ArticleWord, Badges } from './WordDetails'

interface Props {
  words: Word[]
  byId: Map<string, Word>
  progress: Progress
  onProgress: (p: Progress) => void
  onExit: () => void
}

const GRADES: { g: Grade; label: string; cls: string }[] = [
  { g: Rating.Again, label: 'Nochmal', cls: 'again' },
  { g: Rating.Hard, label: 'Schwer', cls: 'hard' },
  { g: Rating.Good, label: 'Gut', cls: 'good' },
  { g: Rating.Easy, label: 'Leicht', cls: 'easy' },
]

const norm = (s: string) => s.toLowerCase().replace(/[.,!?;:()]/g, '').replace(/\s+/g, ' ').trim()

/** Picks the next card: due learning/review cards first, then today's new words,
 *  then learning cards due soon (so the session can finish without waiting). */
function pickNext(p: Progress, sessionIds: string[], now: number): string | null {
  const due = sessionIds
    .filter((id) => p.cards[id] && p.cards[id].due <= now)
    .sort((a, b) => p.cards[a].due - p.cards[b].due)
  if (due.length) return due[0]
  const fresh = sessionIds.find((id) => !p.cards[id])
  if (fresh) return fresh
  const soon = sessionIds
    .filter((id) => p.cards[id] && p.cards[id].due <= now + LEARN_AHEAD_MS)
    .sort((a, b) => p.cards[a].due - p.cards[b].due)
  return soon[0] ?? null
}

export default function Session({ words, byId, progress, onProgress, onExit }: Props) {
  // fixed at session start: everything due now + today's remaining new words
  const [sessionIds] = useState(() => {
    const ids = dueIds(progress, Date.now()).filter((id) => byId.has(id))
    for (const w of newWordsForToday(words, progress)) ids.push(w.id)
    return ids
  })
  const now = useNow(10_000)

  const [currentId, setCurrentId] = useState(() => pickNext(progress, sessionIds, Date.now()))
  const [revealed, setRevealed] = useState(false)
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState(0)
  const history = useRef<{ p: Progress; id: string }[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const word = currentId ? byId.get(currentId) : undefined
  const card = currentId ? progress.cards[currentId] : undefined
  const isNew = !card
  const dir = word ? directionFor(progress.settings.direction, word.id, card?.reps ?? 0) : 'de-en'

  const remaining = useMemo(() => {
    let n = 0
    for (const id of sessionIds) {
      const c = progress.cards[id]
      if (!c || c.due <= now + LEARN_AHEAD_MS) n++
    }
    return n
  }, [progress, sessionIds, now])

  const intervals = useMemo(
    () => (currentId && revealed ? previewIntervals(progress, currentId) : null),
    [progress, currentId, revealed],
  )

  // autoplay: German side visible → say it
  useEffect(() => {
    if (!word || !progress.settings.autoplay) return
    if ((dir === 'de-en' && !revealed) || (dir === 'en-de' && revealed)) play(word.de, word.audio)
  }, [word, dir, revealed, progress.settings.autoplay])

  useEffect(() => {
    if (dir === 'en-de' && !revealed) inputRef.current?.focus()
  }, [currentId, dir, revealed])

  const answer = useCallback((g: Grade) => {
    if (!currentId) return
    history.current.push({ p: progress, id: currentId })
    const next = rate(progress, currentId, g)
    onProgress(next)
    setDone((d) => d + 1)
    setRevealed(false)
    setTyped('')
    setCurrentId(pickNext(next, sessionIds, Date.now()))
  }, [currentId, progress, onProgress, sessionIds])

  const undo = useCallback(() => {
    const last = history.current.pop()
    if (!last) return
    onProgress(last.p)
    setDone((d) => d - 1)
    setCurrentId(last.id)
    setRevealed(true)
  }, [onProgress])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement && e.key !== 'Enter') return
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setRevealed(true) }
      else if (revealed && ['1', '2', '3', '4'].includes(e.key)) answer(Number(e.key) as Grade)
      else if (revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); answer(Rating.Good) }
      else if (e.key === 'z' || e.key === 'u') undo()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [revealed, answer, undo])

  if (!word) {
    return (
      <div className="session done-screen">
        {done > 0 && <Confetti />}
        <div className="big-emoji">🎉</div>
        <h2>Geschafft!</h2>
        <p>{done} Karten in dieser Runde gelernt.</p>
        {done > 0 && <button className="secondary" onClick={undo}>Letzte Antwort rückgängig</button>}
        <button className="primary" onClick={onExit}>Zurück</button>
      </div>
    )
  }

  const typedResult = typed.trim()
    ? norm(typed) === norm(headword(word)) || norm(typed) === norm(word.de)
      ? (word.article && norm(typed) === norm(word.de) ? 'article' : 'ok')
      : 'wrong'
    : null

  return (
    <div className="session">
      <div className="session-bar">
        <button className="link" onClick={onExit}>✕ Beenden</button>
        <div className="progress"><div style={{ width: `${(done / Math.max(1, done + remaining)) * 100}%` }} /></div>
        <span className="muted">{remaining}</span>
      </div>

      <div className="card">
        {isNew && <span className="badge new">Neu</span>}
        {card && card.state === State.Relearning && <span className="badge again">Wiederholen</span>}

        {dir === 'de-en' ? (
          !revealed && (
            <div className="front">
              <ArticleWord w={word} big />
              {word.examples[0] && <p className="hint-sentence">{word.examples[0].de}</p>}
            </div>
          )
        ) : (
          <div className="front">
            <div className="prompt-en">{word.en}</div>
            <Badges w={word} />
            {!revealed && (
              <input
                ref={inputRef}
                className="answer-input"
                placeholder={word.pos === 'noun' ? 'der/die/das …' : 'auf Deutsch…'}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') setRevealed(true) }}
                autoCapitalize="off" autoCorrect="off" spellCheck={false}
              />
            )}
            {revealed && typedResult && (
              <div className={`typed ${typedResult}`}>
                {typedResult === 'ok' ? '✓ richtig' : typedResult === 'article' ? '✓ Wort richtig – Artikel fehlt' : `✗ ${typed}`}
              </div>
            )}
          </div>
        )}

        {revealed && <>{dir === 'en-de' && <hr />}<WordDetails w={word} /></>}
      </div>

      <div className="answer-bar">
        {!revealed ? (
          <button className="primary wide" onClick={() => setRevealed(true)}>Antwort zeigen</button>
        ) : (
          GRADES.map(({ g, label, cls }) => (
            <button key={g} className={`grade ${cls}`} onClick={() => answer(g)}>
              <span>{label}</span>
              <small>{intervals?.[g]}</small>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
