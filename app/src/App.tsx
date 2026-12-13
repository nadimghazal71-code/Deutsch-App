import { useCallback, useEffect, useMemo, useState } from 'react'
import Browse from './components/Browse'
import GrammarPage from './components/grammar/GrammarPage'
import Listen from './components/Listen'
import { Icon } from './components/Icons'
import Session from './components/Session'
import SettingsPage from './components/SettingsPage'
import Stats from './components/Stats'
import Today from './components/Today'
import WordDetails from './components/WordDetails'
import { useBack } from './back'
import { loadWords } from './data'
import { DEMO } from './demo'
import { loadProgress, saveProgress, type Progress } from './store'
import { createSyncer, type SyncState } from './sync'
import type { Word } from './types'

type Tab = 'today' | 'words' | 'grammar' | 'stats' | 'settings'
const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: 'today', icon: 'today', label: 'Heute' },
  { id: 'words', icon: 'words', label: 'Wörter' },
  { id: 'grammar', icon: 'grammar', label: 'Grammatik' },
  { id: 'stats', icon: 'stats', label: 'Statistik' },
  { id: 'settings', icon: 'settings', label: 'Mehr' },
]

// ---- progress persistence + sync (module level: the app is a single instance) ----
let latest: Progress | null = null
let saving = Promise.resolve()
const view: { show: (p: Progress) => void; onSync: (s: SyncState) => void } = { show: () => {}, onSync: () => {} }

function persist(p: Progress) {
  latest = p
  view.show(p)
  // serialize writes so an older snapshot never overwrites a newer one
  saving = saving.then(() => saveProgress(p)).catch((e) => console.error('save failed', e))
}

// the demo has no server: progress stays in the visitor's browser
const syncer: Pick<ReturnType<typeof createSyncer>, 'now' | 'changed'> = DEMO
  ? { now: async () => {}, changed: () => {} }
  : createSyncer({ get: () => latest!, apply: persist, onState: (s) => view.onSync(s) })

export default function App() {
  const [words, setWords] = useState<Word[] | null>(null)
  const [progress, setProgress] = useState<Progress | null>(null)
  const [meta, setMeta] = useState<{ built: string; attribution: string[] } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState<Tab>('today')
  const [studying, setStudying] = useState(false)
  const [listening, setListening] = useState(false)
  const [openWord, setOpenWord] = useState<Word | null>(null)
  const [openTopic, setOpenTopic] = useState<string | null>(null)
  const [practicing, setPracticing] = useState(false)
  const [syncState, setSyncState] = useState<SyncState>({ kind: 'idle' })

  useEffect(() => {
    // the syncer lives outside React; connect it to this component's state
    view.show = setProgress
    view.onSync = setSyncState
    Promise.all([loadWords(), loadProgress()])
      .then(([w, p]) => { setWords(w); latest = p; setProgress(p); syncer.now() })
      .catch((e) => setError(String(e)))
    fetch(`${import.meta.env.BASE_URL}data/meta.json`).then((r) => r.json()).then(setMeta).catch(() => {})
    // ask the browser not to evict IndexedDB under storage pressure (important on phones)
    navigator.storage?.persist?.().catch(() => {})
    // pull the other device's progress whenever the app comes back to the foreground, and every 5 minutes
    const onVisible = () => { if (document.visibilityState === 'visible' && latest) syncer.now() }
    document.addEventListener('visibilitychange', onVisible)
    const id = setInterval(() => { if (latest) syncer.now() }, 5 * 60_000)
    return () => { document.removeEventListener('visibilitychange', onVisible); clearInterval(id) }
  }, [])

  // Android back button: close the word popup / session, then return to "Heute" before leaving the app
  useBack(tab !== 'today', () => setTab('today'), 0)
  useBack(studying, () => setStudying(false))
  useBack(listening, () => setListening(false))
  useBack(!!openWord, () => setOpenWord(null), 2)

  const byId = useMemo(() => new Map((words ?? []).map((w) => [w.id, w])), [words])

  const updateProgress = useCallback((p: Progress) => {
    persist(p)
    syncer.changed()
  }, [])

  if (error) return <div className="page"><h1>Fehler</h1><p>{error}</p></div>
  if (!words || !progress) return <div className="loading">Lädt Wörter…</div>

  if (listening) return <Listen words={words} progress={progress} onExit={() => setListening(false)} />

  if (studying) {
    return (
      <Session words={words} byId={byId} progress={progress} onProgress={updateProgress}
        onExit={() => setStudying(false)} />
    )
  }

  return (
    <div className={`app ${practicing ? 'practicing' : ''}`}>
      <main>
        {tab === 'today' && <Today words={words} byId={byId} progress={progress}
          onStart={() => setStudying(true)} onListen={() => setListening(true)} onOpenWord={setOpenWord}
          onOpenTopic={(id) => { setOpenTopic(id); setTab('grammar') }} />}
        {tab === 'words' && <Browse words={words} progress={progress} onOpenWord={setOpenWord}
          onProgress={updateProgress} onPracticeChange={setPracticing} />}
        {tab === 'grammar' && <GrammarPage words={words} progress={progress} onProgress={updateProgress}
          openTopic={openTopic} setOpenTopic={setOpenTopic} onPracticeChange={setPracticing} />}
        {tab === 'stats' && <Stats words={words} progress={progress} />}
        {tab === 'settings' && <SettingsPage progress={progress} onProgress={updateProgress} meta={meta}
          sync={syncState} onSyncNow={syncer.now} />}
      </main>

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''}
            onClick={() => { if (t.id === 'grammar' && tab === 'grammar') setOpenTopic(null); setTab(t.id) }}>
            <span className="tab-icon"><Icon name={t.icon} size={22} /></span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>

      {openWord && (
        <div className="modal" onClick={() => setOpenWord(null)}>
          <div className="modal-body card" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setOpenWord(null)}>✕</button>
            <WordDetails w={openWord} />
          </div>
        </div>
      )}
    </div>
  )
}
