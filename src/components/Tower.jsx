import { WORK } from './Work.jsx'

/* The portfolio's evidence, read like an F1 timing tower.
   Four sectors per project: Research, Prototype, User testing, Shipped.
   Purple = the strongest of all six, green = done, yellow = partial, grey = not yet. */
const CODE = { 'India Motorsport Navigator': ['NAV', '#e63946'], 'Provenance': ['PRV', '#2f7d5b'], 'Coach Pro': ['CPR', '#d6b25e'], 'Corner': ['COR', '#b8404d'], 'Trust, But Verify': ['TBV', '#6f87a0'], 'Comish': ['CMS', '#e8795c'] }
const BEST = { 0: 'Corner', 1: 'India Motorsport Navigator', 2: 'Coach Pro' }
const SECT = ['R', 'P', 'T', 'S']
const SECT_NAME = ['Research', 'Prototype', 'User testing', 'Shipped']
const SYM = { ok: '✓', part: '◐', no: '○', best: '★' }
const WORD = { ok: 'done', part: 'partial', no: 'not yet', best: 'strongest of the six' }

export default function Tower() {
  const open = (e, n) => {
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('open-project', { detail: n }))
    setTimeout(() => { const el = document.querySelector('#p' + n); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: 'smooth' }) }, 60)
  }
  return (
    <div className="tower" role="table" aria-label="Project evidence in the style of a Formula 1 timing tower">
      <div className="tw-h" role="row"><span>POS</span><span /><span>CODE</span><span>PROJECT</span>{SECT.map((c, i) => (<span key={c} title={SECT_NAME[i]}>{c}</span>))}</div>
      {WORK.map((w, i) => {
        const [code, color] = CODE[w.title]
        return (
          <a key={w.title} className="tw-row" role="row" href={'#p' + w.n} onClick={(e) => open(e, w.n)}>
            <b className="pos">{i + 1}</b>
            <i className="bar" style={{ background: color }} />
            <code>{code}</code>
            <span className="nm">{w.title}<em className="tw-sub">{w.sub}</em></span>
            {w.report.map(([label, st], k) => {
              const kind = BEST[k] === w.title && st === 'ok' ? 'best' : st
              return (<span key={label} role="cell" className={'cell ' + kind} title={label + ': ' + WORD[kind]} aria-label={label + ': ' + WORD[kind]}>{SYM[kind]}</span>)
            })}
          </a>
        )
      })}
      <ul className="tw-key" aria-label="Key">
        <li><i className="cell best">★</i>Strongest of the six</li>
        <li><i className="cell ok">✓</i>Done</li>
        <li><i className="cell part">◐</i>Partial</li>
        <li><i className="cell no">○</i>Not yet</li>
        <li className="tw-sectors">R research · P prototype · T testing · S shipped</li>
      </ul>
    </div>
  )
}
