import { useDeferredValue, useMemo, useState } from 'react'
import { DEMO } from '../demo'
import { useBack } from '../back'
import { formatInterval } from '../srs'
import type { Progress } from '../store'
import type { Level, Word } from '../types'
import { useNow } from '../useNow'
import { ArticleWord } from './WordDetails'
import WordFamilies from './WordFamilies'

interface Props {
  words: Word[]
  progress: Progress
  onOpenWord: (w: Word) => void
  onProgress: (p: Progress) => void
  onPracticeChange: (active: boolean) => void
}

type StatusFilter = 'all' | 'learning' | 'new'
const PAGE = 100

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')

export default function Browse({ words, progress, onOpenWord, onProgress, onPracticeChange }: Props) {
  const [mode, setMode] = useState<'list' | 'families'>('list')
  useBack(mode === 'families', () => setMode('list'))
  const [q, setQ] = useState('')
  const [level, setLevel] = useState<Level | 'all'>(DEMO ? 'all' : 'B1')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [limit, setLimit] = useState(PAGE)
  const dq = useDeferredValue(q)

  const results = useMemo(() => {
    const f = fold(dq.trim())
    return words.filter((w) => {
      if (level !== 'all' && w.level !== level) return false
      const seen = !!progress.cards[w.id]
      if (status === 'learning' && !seen) return false
      if (status === 'new' && seen) return false
      if (!f) return w.pos !== 'affix'
      return fold(w.de).includes(f) || (w.en && fold(w.en).includes(f)) || w.senses.some((s) => fold(s).includes(f))
    })
  }, [words, progress, dq, level, status])

  const now = useNow()
  const modeTabs = (
    <div className="level-tabs">
      <button className={mode === 'list' ? 'active' : ''} onClick={() => setMode('list')}>Alle Wörter</button>
      <button className={mode === 'families' ? 'active' : ''} onClick={() => setMode('families')}>Wortfamilien</button>
    </div>
  )
  if (mode === 'families') {
    return (
      <div className="page">
        <h1>Wörter</h1>
        {modeTabs}
        <WordFamilies words={words} progress={progress} onProgress={onProgress} onPracticeChange={onPracticeChange} />
      </div>
    )
  }
  return (
    <div className="page">
      <h1>Wörter</h1>
      {modeTabs}
      <input className="search" placeholder="Suchen (Deutsch oder Englisch)…" value={q}
        onChange={(e) => { setQ(e.target.value); setLimit(PAGE) }} />
      <div className="filters">
        <select value={level} onChange={(e) => setLevel(e.target.value as Level | 'all')}>
          <option value="all">Alle Niveaus</option>
          <option value="B1">B1</option><option value="A2">A2</option>
          <option value="A1">A1</option>{!DEMO && <option value="B2+">B2+ (Extra)</option>}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)}>
          <option value="all">Alle</option>
          <option value="learning">Gelernt</option>
          <option value="new">Noch nicht gelernt</option>
        </select>
        <span className="muted">{results.length} Wörter</span>
      </div>
      <ul className="word-list">
        {results.slice(0, limit).map((w) => {
          const c = progress.cards[w.id]
          return (
            <li key={w.id} onClick={() => onOpenWord(w)}>
              <ArticleWord w={w} />
              <span className="muted en-col">{w.en}</span>
              {c && <span className="due-chip">{c.due <= now ? 'fällig' : formatInterval(c.due - now)}</span>}
            </li>
          )
        })}
      </ul>
      {results.length > limit && (
        <button className="secondary wide" onClick={() => setLimit(limit + PAGE)}>Mehr anzeigen</button>
      )}
    </div>
  )
}
