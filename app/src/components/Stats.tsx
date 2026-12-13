import { useMemo } from 'react'
import { DRILLS, drillAccuracy, drillProgress } from '../drills'
import { mastery, topicProgress } from '../grammar/engine'
import { TOPICS } from '../grammar/topics'
import { eligible } from '../srs'
import { dayKey, type Progress } from '../store'
import { activityByDay, dueForecast, levelCounts, recentNewPerDay, retention, reviewsByDay, streak } from '../stats'
import type { Level, Word } from '../types'
import { useNow } from '../useNow'

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
const WEEKS = 16

function Heatmap({ activity }: { activity: Map<string, number> }) {
  // columns = weeks (oldest left), rows = Mon..Sun
  const today = new Date()
  const start = new Date(today)
  start.setDate(start.getDate() - ((today.getDay() + 6) % 7) - (WEEKS - 1) * 7)
  const cells: { k: string; n: number; future: boolean }[] = []
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    const k = dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12))
    cells.push({ k, n: activity.get(k) ?? 0, future: d > today })
  }
  const level = (n: number) => (n === 0 ? 0 : n < 15 ? 1 : n < 40 ? 2 : n < 80 ? 3 : 4)
  return (
    <div className="heatmap">
      {cells.map((c) => (
        <div key={c.k} className={`hm l${c.future ? 'f' : level(c.n)}`} title={`${c.k}: ${c.n}`} />
      ))}
    </div>
  )
}

export default function Stats({ words, progress }: { words: Word[]; progress: Progress }) {
  const byDay = useMemo(() => reviewsByDay(progress), [progress])
  const activity = useMemo(() => activityByDay(progress), [progress])
  const levels = useMemo(() => levelCounts(words, progress), [words, progress])
  const forecast = useMemo(() => dueForecast(progress), [progress])
  const ret = retention(progress)

  const remaining = useMemo(
    () => words.filter((w) => eligible(w, progress.settings) && !progress.cards[w.id]).length,
    [words, progress],
  )
  const pace = recentNewPerDay(progress) ?? progress.settings.newPerDay
  const daysLeft = pace > 0 ? Math.ceil(remaining / pace) : null
  const now = useNow(60_000)
  const finish = daysLeft !== null ? new Date(now + daysLeft * 86400000) : null

  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    const k = dayKey(d)
    return { k, d, ...(byDay.get(k) ?? { n: 0, again: 0 }) }
  })
  const max30 = Math.max(1, ...last30.map((x) => x.n))
  const maxF = Math.max(1, ...forecast)
  const totalSeen = Object.keys(progress.cards).length
  const topicsRead = TOPICS.filter((t) => topicProgress(progress, t.id).read).length

  return (
    <div className="page">
      <h1>Statistik</h1>
      <div className="stat-row">
        <div className="stat"><b>🔥 {streak(progress)}</b><span>Tage in Folge</span></div>
        <div className="stat"><b>{totalSeen}</b><span>Wörter gelernt</span></div>
        <div className="stat"><b>{ret === null ? '–' : `${Math.round(ret * 100)}%`}</b><span>Behalten (30 T.)</span></div>
      </div>

      <section>
        <h3>Aktivität – letzte {WEEKS} Wochen</h3>
        <div className="card"><Heatmap activity={activity} /></div>
      </section>

      <section>
        <h3>Fortschritt nach Niveau</h3>
        {(['B1', 'A2', 'A1', 'B2+'] as Level[]).map((l) => {
          const c = levels[l]
          if (!c.total) return null
          return (
            <div key={l} className="level-bar">
              <span className="lvl-label">{l}</span>
              <div className="bar">
                <div className="seen" style={{ width: `${(c.seen / c.total) * 100}%` }} />
                <div className="mature" style={{ width: `${(c.mature / c.total) * 100}%` }} />
              </div>
              <span className="muted">{c.seen}/{c.total}</span>
            </div>
          )
        })}
        <p className="muted small">Dunkel = sicher gelernt (Intervall ≥ 21 Tage)</p>
        {finish && remaining > 0 && (
          <p className="goal">
            🎯 Noch <b>{remaining}</b> Wörter in deinen gewählten Niveaus. Bei {pace.toFixed(pace < 10 ? 1 : 0)} neuen Wörtern
            pro Tag bist du am <b>{finish.toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' })}</b> durch.
          </p>
        )}
      </section>

      <section>
        <h3>Grammatik – {topicsRead}/{TOPICS.length} Themen gelesen</h3>
        <div className="card compact-list">
          {TOPICS.map((t) => {
            const { acc } = mastery(topicProgress(progress, t.id))
            return (
              <div key={t.id} className="compact-row">
                <span>{t.title}</span>
                <span className={acc === null ? 'muted' : acc >= 0.8 ? 'ok-text' : acc >= 0.6 ? 'mid-text' : 'bad-text'}>
                  {acc === null ? '–' : `${Math.round(acc * 100)}%`}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h3>Drills</h3>
        <div className="card compact-list">
          {DRILLS.map((d) => {
            const tp = drillProgress(progress, d.id)
            const acc = drillAccuracy(tp)
            return (
              <div key={d.id} className="compact-row">
                <span>{d.icon} {d.title}</span>
                <span className="muted small">{tp.results.length} Antworten</span>
                <span className={acc === null ? 'muted' : acc >= 0.8 ? 'ok-text' : acc >= 0.6 ? 'mid-text' : 'bad-text'}>
                  {acc === null ? '–' : `${Math.round(acc * 100)}%`}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h3>Wiederholungen – letzte 30 Tage</h3>
        <div className="chart">
          {last30.map((x) => (
            <div key={x.k} className="col" title={`${x.k}: ${x.n} (${x.again}× nochmal)`}>
              <div className="b" style={{ height: `${(x.n / max30) * 100}%` }}>
                <div className="a" style={{ height: `${x.n ? (x.again / x.n) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Fällig in den nächsten 7 Tagen</h3>
        <div className="chart forecast">
          {forecast.map((n, i) => {
            const d = new Date()
            d.setDate(d.getDate() + i)
            return (
              <div key={i} className="col">
                <span className="n">{n}</span>
                <div className="b" style={{ height: `${(n / maxF) * 100}%` }} />
                <span className="d">{i === 0 ? 'heute' : WEEKDAYS[d.getDay()]}</span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
