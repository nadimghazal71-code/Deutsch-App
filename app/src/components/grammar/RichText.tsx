import { Fragment, type ReactNode } from 'react'
import { speakSentence } from '../../audio'
import type { Block } from '../../grammar/types'

/** Renders **bold** and _italic_ inline markup. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|_(.+?)_/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(m[1] !== undefined ? <b key={m.index}>{m[1]}</b> : <i key={m.index}>{m[2]}</i>)
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>
}

const plain = (s: string) => s.replace(/\*\*|_/g, '')

export function Lesson({ blocks }: { blocks: Block[] }) {
  return (
    <div className="lesson">
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h': return <h3 key={i}>{b.text}</h3>
          case 'p': return <p key={i}><Rich text={b.text} /></p>
          case 'tip': return <div key={i} className="tip">💡 <Rich text={b.text} /></div>
          case 'ex': return (
            <ul key={i} className="examples">
              {b.items.map(([de, en], j) => (
                <li key={j}>
                  <button className="icon" title="Vorlesen" onClick={() => speakSentence(plain(de).split(' → ').pop()!)}>🔊</button>
                  <div><div><Rich text={de} /></div><div className="en"><Rich text={en} /></div></div>
                </li>
              ))}
            </ul>
          )
          case 'table': return (
            <div key={i} className="table-wrap">
              {b.caption && <div className="caption">{b.caption}</div>}
              <table>
                <thead><tr>{b.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                <tbody>
                  {b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Rich text={c} /></td>)}</tr>)}
                </tbody>
              </table>
            </div>
          )
        }
      })}
    </div>
  )
}
