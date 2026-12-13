import { useEffect, useMemo, useRef, useState } from 'react'
import { playUrl, say, stopAll } from '../audio'
import { headword } from '../data'
import { newWordsForToday } from '../srs'
import { dayKey, type Progress } from '../store'
import type { Word } from '../types'
import { Icon } from './Icons'
import { ArticleWord } from './WordDetails'

interface Props {
  words: Word[]
  progress: Progress
  onExit: () => void
}

type Source = 'today' | 'learned' | 'week' | 'upcoming' | 'all'

const SOURCES: { id: Source; label: string; empty: string }[] = [
  { id: 'today', label: 'Neue Wörter heute', empty: 'Heute gibt es keine neuen Wörter.' },
  { id: 'learned', label: 'Alles gelernt bis heute', empty: 'Du hast noch keine Wörter gelernt.' },
  { id: 'week', label: 'Letzte 7 Tage', empty: 'In den letzten 7 Tagen hast du noch keine Wörter gelernt.' },
  { id: 'upcoming', label: 'Demnächst (nächste 3 Tage)', empty: 'Keine neuen Wörter mehr – alles gelernt!' },
  { id: 'all', label: 'Alle Wörter', empty: 'Keine Wörter.' },
]
type Mode = 'full' | 'examples' | 'words'
interface Options { mode: Mode; loop: boolean; rate: number }

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: 'full', label: 'Alles', hint: 'Wort · Englisch · Wort · Beispielsatz mit Übersetzung' },
  { id: 'examples', label: 'Wort + Beispiel', hint: 'Wort und Beispielsatz, nur auf Deutsch' },
  { id: 'words', label: 'Nur Wörter', hint: 'Nur die Wörter, eins nach dem anderen' },
]

const OPTS_KEY = 'listen-options'
const DEFAULT_OPTS: Options = { mode: 'full', loop: true, rate: 1 }

function loadOpts(): Options {
  try {
    const o = { ...DEFAULT_OPTS, ...JSON.parse(localStorage.getItem(OPTS_KEY) ?? '{}') }
    return MODES.some((m) => m.id === o.mode) ? o : { ...o, mode: 'full' }
  } catch { return DEFAULT_OPTS }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** The first meaning(s) only, so the English part stays short. */
const shortEn = (en = '') => en.split(';')[0].split(', ').slice(0, 2).join(', ')

const LEVEL_RANK: Record<string, number> = { B1: 0, A2: 1, A1: 2, 'B2+': 3 }

/** Word lists to listen to, each in learning order (oldest first). */
function pickWords(words: Word[], p: Progress, source: Source): Word[] {
  const now = Date.now()
  const learnedOn = (w: Word) => p.cards[w.id]?.introduced ?? ''
  const chronological = (a: Word, b: Word) => learnedOn(a).localeCompare(learnedOn(b)) || a.order - b.order
  const learned = () => words.filter((w) => p.cards[w.id]).sort(chronological)
  const todayNew = () => newWordsForToday(words, p, now)
  if (source === 'today') {
    const today = dayKey(now)
    return [...words.filter((w) => learnedOn(w) === today).sort(chronological), ...todayNew()]
  }
  if (source === 'learned') return [...learned(), ...todayNew()]
  if (source === 'week') {
    const days = new Set(Array.from({ length: 7 }, (_, i) => dayKey(now - i * 86_400_000)))
    return words.filter((w) => days.has(learnedOn(w))).sort(chronological)
  }
  // every word not learned yet, in the order the app will introduce them
  const unseen = newWordsForToday(words, { ...p, settings: { ...p.settings, newPerDay: 1e6 } }, now)
  if (source === 'upcoming') {
    const today = new Set(todayNew().map((w) => w.id))
    return unseen.filter((w) => !today.has(w.id)).slice(0, p.settings.newPerDay * 3)
  }
  // all: learned, then the course order, then words outside the selected levels
  const seen = new Set([...learned(), ...unseen].map((w) => w.id))
  const rest = words.filter((w) => !seen.has(w.id))
    .sort((a, b) => (LEVEL_RANK[a.level] ?? 9) - (LEVEL_RANK[b.level] ?? 9) || a.order - b.order)
  return [...learned(), ...unseen, ...rest]
}

const WINDOW_BEFORE = 40
const WINDOW_AFTER = 120 // long lists ("Alle Wörter") only render the rows around the current word

export default function Listen({ words, progress, onExit }: Props) {
  const [source, setSource] = useState<Source>('today')
  // fixed when the source is chosen, so the list doesn't shift while listening
  const list = useMemo(() => pickWords(words, progress, source), [source]) // eslint-disable-line react-hooks/exhaustive-deps
  // range within the list, 0-based inclusive; -1 as the end = up to the last word
  const [range, setRange] = useState<[number, number]>([0, -1])
  const lo = Math.min(range[0], Math.max(0, list.length - 1))
  const hi = range[1] < 0 ? list.length - 1 : Math.min(range[1], list.length - 1)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [phase, setPhase] = useState<'word' | 'en' | 'example' | 'pause'>('word')
  const [opts, setOpts] = useState<Options>(loadOpts)
  const optsRef = useRef(opts)
  const run = useRef(0) // bumping this cancels the running playback loop
  const listRef = useRef<HTMLUListElement>(null)
  // sleep timer: counts down only while playing, then pauses
  const [timerMin, setTimerMin] = useState(0)
  const [timerLeft, setTimerLeft] = useState(0)
  const [timerDone, setTimerDone] = useState(false)
  const timerLeftRef = useRef(0)

  useEffect(() => {
    optsRef.current = opts
    try { localStorage.setItem(OPTS_KEY, JSON.stringify(opts)) } catch { /* not remembered */ }
  }, [opts])

  // stop speaking when leaving the screen
  useEffect(() => {
    const r = run
    return () => { r.current++; stopAll() }
  }, [])

  // keep the screen on while playing (speech stops when the phone locks)
  useEffect(() => {
    if (!playing || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let alive = true
    const get = () => navigator.wakeLock.request('screen')
      .then((l) => { if (alive) lock = l; else l.release() })
      .catch(() => {})
    get()
    const onVisible = () => { if (document.visibilityState === 'visible') get() }
    document.addEventListener('visibilitychange', onVisible)
    return () => { alive = false; lock?.release(); document.removeEventListener('visibilitychange', onVisible) }
  }, [playing])

  useEffect(() => {
    if (!playing || !timerMin) return
    let last = Date.now()
    const id = setInterval(() => {
      const now = Date.now()
      timerLeftRef.current -= now - last
      last = now
      if (timerLeftRef.current > 0) { setTimerLeft(timerLeftRef.current); return }
      timerLeftRef.current = 0
      setTimerLeft(0); setTimerMin(0); setTimerDone(true)
      run.current++; stopAll(); setPlaying(false)
    }, 1000)
    return () => clearInterval(id)
  }, [playing, timerMin])

  const chooseTimer = (min: number) => {
    timerLeftRef.current = min * 60_000
    setTimerMin(min); setTimerLeft(min * 60_000); setTimerDone(false)
  }

  // keep the current word visible in the list
  useEffect(() => {
    listRef.current?.querySelector('.current')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [index, source])

  async function playFrom(start: number, from = lo, to = hi) {
    const my = ++run.current
    stopAll()
    setPlaying(true)
    const stopped = Symbol('stopped')
    // every step checks first that this run is still the current one (pause/skip start a new run)
    const step = async (p: () => Promise<unknown>) => {
      if (run.current !== my) throw stopped
      await p()
      if (run.current !== my) throw stopped
    }
    try {
      for (let i = start < from || start > to ? from : start; ; i++) {
        if (i > to) {
          if (!optsRef.current.loop || !list.length) break
          i = from
        }
        setIndex(i)
        const w = list[i]
        const o = optsRef.current
        const r = o.rate
        const english = o.mode === 'full'
        const example = o.mode !== 'words'
        const ex = w.examples[0]
        const head = headword(w).replace('(sich) ', 'sich ')

        setPhase('word')
        await step(async () => { if (!(w.audio && await playUrl(w.audio))) await say(head, 'de', r * 0.9) })
        if (english) {
          await step(() => wait(700 / r))
          setPhase('en')
          await step(() => say(shortEn(w.en), 'en', r))
          await step(() => wait(700 / r))
          setPhase('word')
          await step(() => say(head, 'de', r * 0.9))
          await step(() => wait(900 / r))
        }
        if (example && ex) {
          if (!english) await step(() => wait(900 / r))
          setPhase('example')
          await step(() => say(ex.de, 'de', r * 0.95))
          if (english && ex.en) {
            await step(() => wait(500 / r))
            await step(() => say(ex.en!, 'en', r))
          }
        }
        setPhase('pause')
        await step(() => wait((o.mode === 'words' ? 1300 : 1700) / r))
      }
      setPlaying(false)
    } catch (e) {
      if (e !== stopped) throw e
    }
  }

  const pause = () => { run.current++; stopAll(); setPlaying(false) }
  const jump = (i: number) => {
    const size = hi - lo + 1
    const n = lo + ((((i - lo) % size) + size) % size) // wrap around inside the range
    if (playing) playFrom(n)
    else setIndex(n)
  }
  const changeSource = (s: Source) => { pause(); setIndex(0); setRange([0, -1]); setSource(s) }
  const applyRange = (from: number, to: number) => {
    const end = list.length - 1
    const a = Math.max(0, Math.min(from, to, end))
    const b = Math.min(end, Math.max(from, to, 0))
    setRange([a, b === end ? -1 : b])
    const next = index < a || index > b ? a : index
    setIndex(next)
    if (playing) playFrom(next, a, b)
  }
  const tapRow = (i: number) => {
    if (i < lo || i > hi) { pause(); setIndex(i); return } // outside the range: just select it (for "Ab hier"/"Bis hier")
    if (playing) playFrom(i)
    else setIndex(i)
  }
  const english = opts.mode === 'full'
  const example = opts.mode !== 'words'
  const ranged = lo > 0 || hi < list.length - 1
  const first = Math.max(0, index - WINDOW_BEFORE)
  const last = Math.min(list.length, index + WINDOW_AFTER)
  const posInRange = Math.min(Math.max(index, lo), hi) - lo + 1

  const w = list[index]

  return (
    <div className="session listen">
      <div className="session-bar">
        <button className="link" onClick={onExit}>✕ Schliessen</button>
        <div className="progress"><div style={{ width: `${list.length ? (posInRange / (hi - lo + 1)) * 100 : 0}%` }} /></div>
        <span className="muted">{list.length ? posInRange : 0}/{list.length ? hi - lo + 1 : 0}</span>
      </div>

      <select className="listen-source" value={source} onChange={(e) => changeSource(e.target.value as Source)} aria-label="Wörter">
        {SOURCES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
      </select>

      {!w ? (
        <div className="card listen-now"><p className="muted">{SOURCES.find((x) => x.id === source)!.empty}</p></div>
      ) : (
        <div className={`card listen-now ${playing ? 'on' : ''}`}>
          <div className={`listen-word ${phase === 'word' && playing ? 'speaking' : ''}`}><ArticleWord w={w} big /></div>
          {english && <div className={`listen-en ${phase === 'en' && playing ? 'speaking' : ''}`}>{w.en}</div>}
          {example && w.examples[0] && (
            <div className={`listen-ex ${phase === 'example' && playing ? 'speaking' : ''}`}>
              <div>{w.examples[0].de}</div>
              {english && w.examples[0].en && <div className="muted small">{w.examples[0].en}</div>}
            </div>
          )}
        </div>
      )}

      <div className="listen-controls">
        <button className="round" onClick={() => jump(index - 1)} disabled={!list.length} aria-label="Zurück"><Icon name="prev" /></button>
        <button className="round big" onClick={() => (playing ? pause() : playFrom(index))} disabled={!list.length}
          aria-label={playing ? 'Pause' : 'Abspielen'}>
          <Icon name={playing ? 'pause' : 'play'} size={30} />
        </button>
        <button className="round" onClick={() => jump(index + 1)} disabled={!list.length} aria-label="Weiter"><Icon name="next" /></button>
      </div>

      <div className="level-tabs listen-modes">
        {MODES.map((m) => (
          <button key={m.id} className={opts.mode === m.id ? 'active' : ''} onClick={() => setOpts((o) => ({ ...o, mode: m.id }))}>{m.label}</button>
        ))}
      </div>
      <p className="muted small listen-hint">{MODES.find((m) => m.id === opts.mode)!.hint}</p>
      <div className="listen-opts">
        <button className={`chip-toggle ${opts.loop ? 'on' : ''}`} onClick={() => setOpts((o) => ({ ...o, loop: !o.loop }))}>Endlos</button>
        <select value={timerMin} onChange={(e) => chooseTimer(Number(e.target.value))} aria-label="Timer">
          <option value={0}>Timer aus</option>
          {[5, 10, 15, 20, 30, 45, 60].map((m) => <option key={m} value={m}>Timer {m} Min</option>)}
        </select>
        <select value={opts.rate} onChange={(e) => setOpts((o) => ({ ...o, rate: Number(e.target.value) }))} aria-label="Tempo">
          <option value={0.8}>0.8×</option>
          <option value={0.9}>0.9×</option>
          <option value={1}>1×</option>
          <option value={1.1}>1.1×</option>
          <option value={1.2}>1.2×</option>
        </select>
      </div>
      {(timerMin > 0 || timerDone) && (
        <p className="listen-timer">{timerDone ? '⏱ Timer abgelaufen' : `⏱ Stoppt in ${Math.floor(timerLeft / 60_000)}:${String(Math.floor(timerLeft / 1000) % 60).padStart(2, '0')}${playing ? '' : ' (pausiert)'}`}</p>
      )}

      {list.length > 1 && (
        <div className="listen-range">
          <span className="muted small">Bereich</span>
          <label>von <input type="number" min={1} max={list.length} defaultValue={lo + 1} key={`a${lo}`}
            onBlur={(e) => applyRange((Number(e.target.value) || 1) - 1, hi)}
            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} /></label>
          <label>bis <input type="number" min={1} max={list.length} defaultValue={hi + 1} key={`b${hi}`}
            onBlur={(e) => applyRange(lo, (Number(e.target.value) || list.length) - 1)}
            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} /></label>
          <button className="chip-toggle" onClick={() => applyRange(index, hi < index ? list.length - 1 : hi)}>Ab hier</button>
          <button className="chip-toggle" onClick={() => applyRange(lo > index ? 0 : lo, index)}>Bis hier</button>
          {ranged && <button className="chip-toggle on" onClick={() => applyRange(0, list.length - 1)}>✕ Alle</button>}
          {ranged && (
            <div className="muted small listen-range-words">
              {headword(list[lo])} → {headword(list[hi])} · {hi - lo + 1} Wörter
            </div>
          )}
        </div>
      )}
      <p className="muted small listen-hint">Der Bildschirm bleibt beim Abspielen an. Neue Einstellungen gelten ab dem nächsten Wort.</p>

      <ul className="word-list listen-list" ref={listRef}>
        {first > 0 && <li className="muted small more">… {first} Wörter davor</li>}
        {list.slice(first, last).map((x, k) => {
          const i = first + k
          return (
            <li key={x.id} className={`${i === index ? 'current' : ''} ${i < lo || i > hi ? 'out' : ''}`} onClick={() => tapRow(i)}>
              <span className="num">{i + 1}</span>
              <span className={`dot art-bg-${x.pluralOnly ? 'pl' : x.article ?? 'none'}`} />
              <ArticleWord w={x} />
              {english && <span className="muted">{shortEn(x.en)}</span>}
            </li>
          )
        })}
        {last < list.length && <li className="muted small more">… {list.length - last} weitere</li>}
      </ul>
    </div>
  )
}
