import { useMemo } from 'react'
import { suggestTopic, topicProgress } from '../grammar/engine'
import { TOPICS, topicLevel } from '../grammar/topics'
import { dueIds, introducedOn, newWordsForToday } from '../srs'
import { dayKey, type Progress } from '../store'
import { DEMO } from '../demo'
import { useInstall } from '../install'
import { streak } from '../stats'
import type { Word } from '../types'
import { useNow } from '../useNow'
import { Icon, Ring } from './Icons'
import { ArticleWord } from './WordDetails'

interface Props {
  words: Word[]
  byId: Map<string, Word>
  progress: Progress
  onStart: () => void
  onOpenWord: (w: Word) => void
  onOpenTopic: (id: string) => void
  onListen: () => void
}

const WEEKDAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

function greeting(h: number) {
  if (h < 5) return 'Gute Nacht'
  if (h < 11) return 'Guten Morgen'
  if (h < 17) return 'Guten Tag'
  return 'Guten Abend'
}

export default function Today({ words, byId, progress, onStart, onOpenWord, onOpenTopic, onListen }: Props) {
  const now = useNow()
  const [install, doInstall] = useInstall()
  const phone = window.matchMedia('(pointer: coarse)').matches
  const today = dayKey(now)
  const date = new Date(now)
  const grammar = suggestTopic(progress)
  const grammarDoneToday = TOPICS.some((t) => topicProgress(progress, t.id).results.some((r) => dayKey(r[2]) === today))
  const due = useMemo(() => dueIds(progress, now).filter((id) => byId.has(id)), [progress, byId, now])
  const fresh = useMemo(() => newWordsForToday(words, progress, now), [words, progress, now])
  const learnedToday = introducedOn(progress, today)
  const reviewedToday = progress.log.filter((l) => dayKey(l.t) === today).length
  const todaysWords = words.filter((w) => progress.cards[w.id]?.introduced === today)
  const s = streak(progress, now)
  const total = due.length + fresh.length
  const dayProgress = reviewedToday + total === 0 ? 0 : reviewedToday / (reviewedToday + total)

  return (
    <div className="page today">
      <header className="hero">
        <div className="hero-text">
          <div className="hero-date">{WEEKDAYS[date.getDay()]}, {date.getDate()}. {MONTHS[date.getMonth()]}</div>
          <h1>{greeting(date.getHours())}!</h1>
          <div className={`streak-pill ${s > 0 ? 'on' : ''}`}>
            <Icon name="flame" size={16} /> {s} {s === 1 ? 'Tag' : 'Tage'} in Folge
          </div>
        </div>
        <Ring value={total === 0 && reviewedToday > 0 ? 1 : dayProgress} size={96}>
          <b>{total === 0 && reviewedToday > 0 ? '✓' : `${Math.round(dayProgress * 100)}%`}</b>
          <span>heute</span>
        </Ring>
      </header>

      {install === 'available' && (
        <button className="install-card" onClick={doInstall}>
          <img src="./icon-192.png" alt="" />
          <span><b>App installieren</b><span className="muted small">Mit eigenem Symbol, Vollbild und offline</span></span>
          <Icon name="play" size={18} />
        </button>
      )}
      {install === 'unavailable' && phone && (
        <div className="install-card hint">
          <img src="./icon-192.png" alt="" />
          <span className="small">Als App nutzen: im Chrome-Menü <b>⋮</b> auf <b>„App installieren“</b> tippen
            (nicht „Herunterladen“).</span>
        </div>
      )}

      {DEMO && (
        <div className="demo-note">
          <b>Demo</b> · 2 000 häufige Wörter aus offenen Quellen (Wiktionary, Tatoeba). Dein Fortschritt bleibt in diesem Browser.
        </div>
      )}

      <div className="tiles">
        <div className="tile t-review"><Icon name="repeat" /><b>{due.length}</b><span>Wiederholen</span></div>
        <div className="tile t-new"><Icon name="sparkle" /><b>{fresh.length}</b><span>Neue Wörter</span></div>
        <div className="tile t-goal"><Icon name="target" /><b>{learnedToday}<small>/{progress.settings.newPerDay}</small></b><span>Tagesziel</span></div>
      </div>

      {total > 0 ? (
        <button className="start-card" onClick={onStart}>
          <div>
            <div className="start-title">Los geht's!</div>
            <div className="start-sub">{due.length} Wiederholungen · {fresh.length} neue Wörter</div>
          </div>
          <span className="start-go"><Icon name="play" size={22} /></span>
        </button>
      ) : (
        <div className="done-card">
          <div className="done-emoji">🎉</div>
          <div>
            <b>Alles erledigt für heute!</b>
            <div className="muted small">Morgen warten {progress.settings.newPerDay} neue Wörter auf dich.</div>
          </div>
        </div>
      )}

      <button className="grammar-card listen-card" onClick={onListen}>
        <span className="grammar-icon"><Icon name="headphones" size={26} /></span>
        <span className="grammar-text">
          <span className="eyebrow">Tagesaudio</span>
          <span className="grammar-title">Wörter anhören</span>
          <span className="muted small">{todaysWords.length + fresh.length} Wörter · zum Gehen, Joggen, Pendeln</span>
        </span>
        <span className="listen-go"><Icon name="play" size={18} /></span>
      </button>

      <button className="grammar-card" onClick={() => onOpenTopic(grammar.id)}>
        <span className="grammar-icon"><Icon name="grammar" size={26} /></span>
        <span className="grammar-text">
          <span className="eyebrow">{grammarDoneToday ? '✓ Grammatik geübt · weiter mit' : 'Grammatik des Tages'}</span>
          <span className="grammar-title">{grammar.title}</span>
          <span className="muted small">{grammar.en}</span>
        </span>
        <span className={`badge lvl-${topicLevel(grammar)}`}>{topicLevel(grammar)}</span>
      </button>

      {fresh.length > 0 && (
        <section>
          <h3 className="section-title">Neue Wörter heute <span className="count">{fresh.length}</span></h3>
          <ul className="word-list">
            {fresh.map((w) => (
              <li key={w.id} onClick={() => onOpenWord(w)}>
                <span className={`dot art-bg-${w.pluralOnly ? 'pl' : w.article ?? 'none'}`} />
                <ArticleWord w={w} />
                <span className="muted">{w.en}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {todaysWords.length > 0 && (
        <section>
          <h3 className="section-title">Heute gelernt <span className="count">{todaysWords.length}</span></h3>
          <ul className="word-list">
            {todaysWords.map((w) => (
              <li key={w.id} onClick={() => onOpenWord(w)}>
                <span className={`dot art-bg-${w.pluralOnly ? 'pl' : w.article ?? 'none'}`} />
                <ArticleWord w={w} />
                <span className="muted">{w.en}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
