import { useState } from 'react'

const ICON = { ok: '✓', part: '◐', no: '○', live: '●', next: '▶' }
export function Dot({ s }) { return <i className={'lb-dot ' + s}>{ICON[s]}</i> }

export function Board({ title, asof, tabs, children }) {
  const [tab, setTab] = useState(0)
  return (
    <div className="demo lb">
      <div className="demo-tag">{title}</div>
      <div className="lb-head"><span className="lb-pulse"><i />Live board</span><span>As of {asof}</span></div>
      <div className="lb-tabs" role="tablist">{tabs.map((t, i) => (<button key={t} type="button" role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{t}</button>))}</div>
      <div className="lb-body" key={tab}>{children[tab]}</div>
      <p className="lb-note">Compiled from news reports and official releases, with sources listed. Dates and plans change, so confirm with the organisers before you plan around them.</p>
    </div>
  )
}

export function Rows({ rows }) {
  return (
    <ol className="lb-rows">
      {rows.map(([s, when, text]) => (<li key={when + text.slice(0, 12)}><Dot s={s} /><time>{when}</time><p>{text}</p></li>))}
    </ol>
  )
}

export function Sources({ list }) {
  return (<ul className="lb-src">{list.map(([n, u]) => (<li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n} ↗</a></li>))}</ul>)
}
