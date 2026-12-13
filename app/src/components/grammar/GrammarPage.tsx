import { useEffect, useState } from 'react'
import { useBack } from '../../back'
import { loadForms, loadSentences } from '../../data'
import { DRILL_BUILDERS, DRILLS, drillAccuracy, drillProgress, recordDrill, type Drill } from '../../drills'
import { buildSession, markRead, mastery, recordResult, suggestTopic, topicProgress } from '../../grammar/engine'
import type { GenContext } from '../../grammar/generators'
import { TOPIC_BY_ID, TOPICS, topicLevel } from '../../grammar/topics'
import type { GrammarLevel, PracticeItem } from '../../grammar/types'
import type { Progress } from '../../store'
import type { Word } from '../../types'
import Practice from './Practice'
import { Lesson } from './RichText'

interface Props {
  words: Word[]
  progress: Progress
  onProgress: (p: Progress) => void
  openTopic: string | null
  setOpenTopic: (id: string | null) => void
  onPracticeChange: (active: boolean) => void
}

const LEVEL_TABS: GrammarLevel[] = ['A1', 'A2', 'B1']
const LEVEL_KEY = 'grammar-level-tab'

function MasteryBar({ acc }: { acc: number | null }) {
  if (acc === null) return <div className="mastery none">neu</div>
  const cls = acc >= 0.8 ? 'good' : acc >= 0.6 ? 'mid' : 'low'
  return (
    <div className={`mastery ${cls}`}>
      <div className="bar"><div className="seen" style={{ width: `${acc * 100}%` }} /></div>
      <span>{Math.round(acc * 100)}%</span>
    </div>
  )
}

export default function GrammarPage({ words, progress, onProgress, openTopic, setOpenTopic, onPracticeChange }: Props) {
  const [ctx, setCtx] = useState<GenContext | null>(null)
  const [session, setSession] = useState<PracticeItem[] | null>(null)
  const [drill, setDrill] = useState<{ d: Drill; items: PracticeItem[] } | null>(null)
  const [round, setRound] = useState(0)
  const [levelTab, setLevelTab] = useState<GrammarLevel>(() => {
    try {
      const saved = localStorage.getItem(LEVEL_KEY) as GrammarLevel | null
      if (saved && LEVEL_TABS.includes(saved)) return saved
    } catch { /* ignore */ }
    return topicLevel(suggestTopic(progress))
  })
  const topic = openTopic ? TOPIC_BY_ID.get(openTopic) : undefined

  useEffect(() => {
    Promise.all([loadForms(), loadSentences()]).then(([forms, sents]) => setCtx({ words, forms, sents }))
  }, [words])

  useBack(!!openTopic, () => setOpenTopic(null))
  useBack(!!session, () => setSession(null))
  useBack(!!drill, () => setDrill(null))

  useEffect(() => { onPracticeChange(!!session || !!drill) }, [session, drill, onPracticeChange])

  // opening a lesson counts as having read it
  useEffect(() => {
    if (topic && !topicProgress(progress, topic.id).read) onProgress(markRead(progress, topic.id))
  }, [topic, progress, onProgress])

  const startDrill = (d: Drill) => {
    if (!ctx) return
    setRound((r) => r + 1) // remount Practice so a new round starts at question 1
    setDrill({ d, items: DRILL_BUILDERS[d.id](words, ctx.forms, progress) })
  }

  if (drill) {
    return (
      <Practice key={round} title={drill.d.title} items={drill.items} instant
        onResult={(key, ok) => onProgress(recordDrill(progress, drill.d.id, key, ok))}
        onExit={() => setDrill(null)} onAgain={() => startDrill(drill.d)} />
    )
  }

  const start = () => {
    if (!topic || !ctx) return
    setRound((r) => r + 1)
    setSession(buildSession(topic, ctx, progress))
  }

  if (topic && session) {
    return (
      <Practice key={round} title={topic.title} items={session}
        onResult={(key, ok) => onProgress(recordResult(progress, topic.id, key, ok))}
        onExit={() => setSession(null)} onAgain={start} />
    )
  }

  if (topic) {
    const tp = topicProgress(progress, topic.id)
    const { acc, n } = mastery(tp)
    return (
      <div className="page">
        <button className="link" onClick={() => setOpenTopic(null)}>← Alle Themen</button>
        <h1>{topic.title}</h1>
        <p className="muted">{topic.en}</p>
        <div className="topic-stats">
          <MasteryBar acc={acc} />
          <span className="muted small">{n} Antworten</span>
        </div>
        <button className="primary wide big-btn" disabled={!ctx} onClick={start}>
          {ctx ? 'Üben (10 Aufgaben)' : 'Lädt…'}
        </button>
        <Lesson blocks={topic.lesson} />
        <button className="primary wide big-btn" disabled={!ctx} onClick={start}>Üben</button>
      </div>
    )
  }

  const suggested = suggestTopic(progress)
  const chooseLevel = (l: GrammarLevel) => {
    setLevelTab(l)
    try { localStorage.setItem(LEVEL_KEY, l) } catch { /* private mode: not remembered */ }
  }
  return (
    <div className="page">
      <h1>Grammatik & Drills</h1>
      <div className="suggest card" onClick={() => setOpenTopic(suggested.id)}>
        <div className="muted small">Vorschlag für heute</div>
        <div className="suggest-title">{suggested.title}</div>
        <div className="muted small">{suggested.en}</div>
      </div>
      <div className="level-tabs">
        {LEVEL_TABS.map((l) => (
          <button key={l} className={levelTab === l ? 'active' : ''} onClick={() => chooseLevel(l)}>
            {l} <span className="muted small">{TOPICS.filter((t) => topicLevel(t) === l).length}</span>
          </button>
        ))}
      </div>
      <ul className="topic-list">
        {TOPICS.filter((t) => topicLevel(t) === levelTab).map((t, idx) => {
          const tp = topicProgress(progress, t.id)
          const { acc } = mastery(tp)
          return (
            <li key={t.id} onClick={() => setOpenTopic(t.id)}>
              <span className="num">{idx + 1}</span>
              <div className="topic-main">
                <div className="topic-title">{t.title} {tp.read && <span className="read">✓</span>}</div>
                <div className="muted small">{t.summary}</div>
              </div>
              <MasteryBar acc={acc} />
            </li>
          )
        })}
      </ul>

      <h3>Schnell-Drills</h3>
      <p className="muted small">15 kurze Aufgaben – zuerst mit Wörtern, die du schon gelernt hast.</p>
      <div className="drill-grid">
        {DRILLS.map((d) => {
          const acc = drillAccuracy(drillProgress(progress, d.id))
          return (
            <button key={d.id} className="drill card" disabled={!ctx} onClick={() => startDrill(d)}>
              <span className="drill-icon">{d.icon}</span>
              <span className="drill-title">{d.title}</span>
              <span className="muted small">{d.en}</span>
              <span className="muted small">{acc === null ? 'neu' : `${Math.round(acc * 100)}% richtig`}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
