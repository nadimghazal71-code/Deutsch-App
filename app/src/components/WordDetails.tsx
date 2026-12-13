import { useEffect, useState } from 'react'
import { play, speakSentence } from '../audio'
import { headword, loadForms } from '../data'
import type { FormsMap, Word } from '../types'

const PERSONS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie']
const CASES = ['Nom.', 'Gen.', 'Dat.', 'Akk.']
const POS_LABEL: Record<string, string> = {
  noun: 'Nomen', verb: 'Verb', adj: 'Adjektiv', adv: 'Adverb', prep: 'Präposition', conj: 'Konjunktion',
  pron: 'Pronomen', det: 'Artikelwort', num: 'Zahl', intj: 'Interjektion', phrase: 'Ausdruck', particle: 'Partikel',
}

export function ArticleWord({ w, big = false }: { w: Word; big?: boolean }) {
  const art = w.pluralOnly ? 'pl' : w.article
  return (
    <span className={`headword ${big ? 'big' : ''}`}>
      {art && <span className={`art art-${art}`}>{w.pluralOnly ? 'die' : w.article} </span>}
      <span>{headword(w).replace(/^(der|die|das) /, '')}</span>
    </span>
  )
}

export function Badges({ w }: { w: Word }) {
  return (
    <div className="badges">
      <span className={`badge lvl-${w.level.replace('+', 'p')}`}>{w.level}</span>
      {POS_LABEL[w.pos] && <span className="badge">{POS_LABEL[w.pos]}</span>}
      {w.regions?.map((r) => <span key={r} className="badge region">{r}</span>)}
      {w.verb?.separable && <span className="badge">trennbar</span>}
      {w.verb?.strong && <span className="badge">unregelmäßig</span>}
      {w.lesson && <span className="badge muted">Lektion {w.lesson.slice(1)}</span>}
    </div>
  )
}

function Grammar({ w }: { w: Word }) {
  const v = w.verb
  return (
    <dl className="grammar">
      {w.pos === 'noun' && (
        <>
          <dt>Plural</dt>
          <dd>{w.pluralOnly ? 'nur Plural' : w.plural ? `die ${w.plural}` : '—'}</dd>
          {w.genitive && <><dt>Genitiv</dt><dd>des {w.genitive}</dd></>}
          {w.feminine && <><dt>weiblich</dt><dd>die {w.feminine.lemma}, die {w.feminine.plural}</dd></>}
        </>
      )}
      {v && (
        <>
          {v.pres3 && <><dt>Präsens</dt><dd>er/sie {v.pres3}</dd></>}
          {v.prat && <><dt>Präteritum</dt><dd>er/sie {v.prat}</dd></>}
          {v.pp && <><dt>Perfekt</dt><dd>er/sie {v.aux ?? 'hat'} {v.pp}</dd></>}
          {v.case && <><dt>Kasus</dt><dd>+ {v.case}</dd></>}
          {v.prep && <><dt>Präposition</dt><dd>{w.de} {v.prep}</dd></>}
        </>
      )}
      {w.adj && (
        <>
          <dt>Steigerung</dt>
          <dd>{w.de} – {w.adj.comp}{w.adj.sup ? ` – ${w.adj.sup}` : ''}</dd>
        </>
      )}
      {w.see && <><dt>Varianten</dt><dd>{w.see}</dd></>}
    </dl>
  )
}

function Tables({ w }: { w: Word }) {
  const [forms, setForms] = useState<FormsMap | null>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (open && !forms) loadForms().then(setForms)
  }, [open, forms])
  if (w.pos !== 'verb' && w.pos !== 'noun') return null
  const f = forms?.[w.id]
  return (
    <details className="tables" onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary>{w.pos === 'verb' ? 'Konjugation' : 'Deklination'}</summary>
      {open && !forms && <p className="muted">Lädt…</p>}
      {forms && !f && <p className="muted">Keine Tabelle vorhanden.</p>}
      {f?.verb && (
        <table>
          <thead><tr><th /><th>Präsens</th><th>Präteritum</th><th>Konj. II</th></tr></thead>
          <tbody>
            {PERSONS.map((p, i) => (
              <tr key={p}>
                <th>{p}</th>
                <td>{f.verb!.present[i] ?? '—'}</td>
                <td>{f.verb!.preterite[i] ?? '—'}</td>
                <td>{f.verb!.subj2[i] ?? '—'}</td>
              </tr>
            ))}
            <tr><th>Imperativ</th><td colSpan={3}>{f.verb.imperative.filter(Boolean).join(' / ') || '—'}</td></tr>
          </tbody>
        </table>
      )}
      {f?.noun && (
        <table>
          <thead><tr><th /><th>Singular</th><th>Plural</th></tr></thead>
          <tbody>
            {CASES.map((c, i) => (
              <tr key={c}><th>{c}</th><td>{f.noun!.sg[i] ?? '—'}</td><td>{f.noun!.pl[i] ?? '—'}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </details>
  )
}

export function Examples({ w, max = 4 }: { w: Word; max?: number }) {
  const [showEn, setShowEn] = useState<Record<number, boolean>>({})
  if (!w.examples.length) return null
  return (
    <ul className="examples">
      {w.examples.slice(0, max).map((e, i) => (
        <li key={i}>
          <button className="icon" title="Vorlesen" onClick={() => speakSentence(e.de)}>🔊</button>
          <div>
            <div>{e.de}</div>
            {e.en && (showEn[i]
              ? <div className="en">{e.en}</div>
              : <button className="link" onClick={() => setShowEn({ ...showEn, [i]: true })}>Übersetzung</button>)}
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Full information about a word: used on the back of study cards and in the word browser. */
export default function WordDetails({ w }: { w: Word }) {
  return (
    <div className="details">
      <div className="head-row">
        <ArticleWord w={w} big />
        <button className="icon" title="Aussprache" onClick={() => play(w.de, w.audio)}>🔊</button>
      </div>
      {w.ipa && <div className="ipa">{w.ipa}</div>}
      <div className="meaning">{w.en}</div>
      {w.senses.length > 1 && (
        <details className="senses">
          <summary>weitere Bedeutungen</summary>
          <ul>{w.senses.map((s) => <li key={s}>{s}</li>)}</ul>
        </details>
      )}
      <Badges w={w} />
      <Grammar w={w} />
      <Examples w={w} />
      <Tables w={w} />
    </div>
  )
}
