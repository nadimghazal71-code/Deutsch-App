import { useRef, useState } from 'react'
import { emptyProgress, exportProgress, parseImport, type Direction, type Progress, type Settings } from '../store'
import { DEMO } from '../demo'
import type { SyncState } from '../sync'
import type { Level } from '../types'

interface Props {
  progress: Progress
  onProgress: (p: Progress) => void
  meta: { built: string; attribution: string[] } | null
  sync: SyncState
  onSyncNow: () => void
}

/** timestamp for sync bookkeeping (called from event handlers only) */
const stamp = () => Date.now()

function syncLabel(s: SyncState): string {
  switch (s.kind) {
    case 'ok': return `✓ ${new Date(s.at).toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })}`
    case 'syncing': return 'läuft…'
    case 'offline': return 'offline'
    case 'login': return 'Anmeldung abgelaufen – Seite neu laden'
    case 'unavailable': return 'nicht verfügbar'
    default: return '–'
  }
}

const LEVELS: { l: Level; label: string }[] = [
  { l: 'A1', label: 'A1' },
  { l: 'A2', label: 'A2' },
  { l: 'B1', label: DEMO ? 'B1' : 'B1 (Goethe + Lehrbuch)' },
  ...(DEMO ? [] : [{ l: 'B2+' as Level, label: 'Extra (häufige Wörter über B1)' }]),
]

export default function SettingsPage({ progress, onProgress, meta, sync, onSyncNow }: Props) {
  const s = progress.settings
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const update = (patch: Partial<Settings>) =>
    onProgress({ ...progress, settings: { ...s, ...patch }, settingsUpdated: stamp() })

  const toggleLevel = (l: Level) => {
    const levels = s.levels.includes(l) ? s.levels.filter((x) => x !== l) : [...s.levels, l]
    if (levels.length) update({ levels })
  }

  const onImport = async (f: File | undefined) => {
    if (!f) return
    try {
      const p = await parseImport(f)
      if (!confirm(`Fortschritt ersetzen? (${Object.keys(p.cards).length} Wörter, ${p.log.length} Wiederholungen)`)) return
      onProgress(p)
      setMsg('✓ Importiert')
    } catch (e) {
      setMsg(`✗ ${(e as Error).message}`)
    }
  }

  return (
    <div className="page settings">
      <h1>Einstellungen</h1>

      <section>
        <label className="row">
          <span>Neue Wörter pro Tag</span>
          <input type="number" min={0} max={100} value={s.newPerDay}
            onChange={(e) => update({ newPerDay: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} />
        </label>
        <label className="row">
          <span>Abfragerichtung</span>
          <select value={s.direction} onChange={(e) => update({ direction: e.target.value as Direction })}>
            <option value="de-en">Deutsch → Englisch</option>
            <option value="en-de">Englisch → Deutsch (mit Eingabe)</option>
            <option value="mixed">Gemischt</option>
          </select>
        </label>
        <label className="row">
          <span>Ziel-Behaltensquote</span>
          <select value={s.retention} onChange={(e) => update({ retention: Number(e.target.value) })}>
            <option value={0.85}>85% (weniger Wiederholungen)</option>
            <option value={0.9}>90% (empfohlen)</option>
            <option value={0.95}>95% (mehr Wiederholungen)</option>
          </select>
        </label>
        <label className="row">
          <span>Aussprache automatisch abspielen</span>
          <input type="checkbox" checked={s.autoplay} onChange={(e) => update({ autoplay: e.target.checked })} />
        </label>
      </section>

      <section>
        <h3>Niveaus (neue Wörter, Drills & Grammatik)</h3>
        <label className="row">
          <span>Reihenfolge neuer Wörter</span>
          <select value={s.newOrder ?? 'b1-first'} onChange={(e) => update({ newOrder: e.target.value as Settings['newOrder'] })}>
            <option value="b1-first">B1-Liste zuerst, dann A2, A1</option>
            <option value="mixed">Niveaus abwechselnd</option>
          </select>
        </label>
        {LEVELS.map(({ l, label }) => (
          <label key={l} className="row">
            <span>{label}</span>
            <input type="checkbox" checked={s.levels.includes(l)} onChange={() => toggleLevel(l)} />
          </label>
        ))}
        <label className="row">
          <span>Österreichische Varianten (Schweizer Wörter sind immer dabei)</span>
          <input type="checkbox" checked={s.austrian} onChange={(e) => update({ austrian: e.target.checked })} />
        </label>
      </section>

      <section>
        <h3>Daten & Synchronisation</h3>
        {DEMO ? (
          <p className="muted small">
            Demo: Dein Fortschritt wird nur in diesem Browser gespeichert. Mit einer Sicherungsdatei kannst du ihn mitnehmen.
          </p>
        ) : (
          <>
            <div className="row sync-row">
              <span>Synchronisation: <b>{syncLabel(sync)}</b></span>
              <button className="secondary" onClick={onSyncNow} disabled={sync.kind === 'syncing'}>Jetzt synchronisieren</button>
            </div>
            <p className="muted small">
              Laptop und Handy gleichen sich automatisch ab (beim Öffnen und nach jeder Änderung).
              Zusätzlich kannst du eine Sicherungsdatei exportieren.
            </p>
          </>
        )}
        <div className="btn-row">
          <button className="secondary" onClick={() => {
            exportProgress(progress)
            onProgress({ ...progress, lastExport: Date.now() })
          }}>Exportieren</button>
          <button className="secondary" onClick={() => fileRef.current?.click()}>Importieren</button>
          <input ref={fileRef} type="file" accept="application/json" hidden
            onChange={(e) => { onImport(e.target.files?.[0]); e.target.value = '' }} />
        </div>
        {msg && <p>{msg}</p>}
        <p className="muted small">
          Letzte Sicherung: {progress.lastExport ? new Date(progress.lastExport).toLocaleDateString('de-CH') : 'noch nie'}
        </p>
        <button className="danger" onClick={() => {
          if (confirm('Wirklich den gesamten Lernfortschritt löschen? Das kann nicht rückgängig gemacht werden.')) {
            // resetAt makes the reset stick on the other device too when syncing
            onProgress({ ...emptyProgress(), settings: s, settingsUpdated: stamp(), resetAt: stamp() })
          }
        }}>Fortschritt zurücksetzen</button>
      </section>

      {meta && (
        <section className="credits">
          <h3>Quellen</h3>
          <ul>{meta.attribution.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="muted small">Wortdaten erstellt am {meta.built}</p>
        </section>
      )}
    </div>
  )
}
