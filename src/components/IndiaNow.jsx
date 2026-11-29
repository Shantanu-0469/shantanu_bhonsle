import { Board, Dot, Rows, Sources } from './LiveBoard.jsx'
import { ASOF, RACES, F1_TIMELINE, LADDER_CHECK, SRC_INDIA } from '../data/live.js'

const fmt = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
function status(r, today, nextKey) {
  const s = new Date(r.start + 'T00:00:00'), e = new Date(r.end + 'T23:59:59')
  if (e < today) return 'ok'
  if (s <= today && today <= e) return 'live'
  return r.start + r.series === nextKey ? 'next' : 'no'
}
const LABEL = { ok: 'Done', live: 'Live now', next: 'Next up', no: 'Upcoming' }

export default function IndiaNow() {
  const today = new Date()
  const upcoming = RACES.filter((r) => new Date(r.end + 'T23:59:59') >= today).sort((a, b) => a.start.localeCompare(b.start))[0]
  const nextKey = upcoming ? upcoming.start + upcoming.series : ''
  return (
    <Board title="India · right now · racing" asof={ASOF} tabs={['2026 season', 'Ladder check', 'The F1 question', 'On the ladder', 'Sources']}>
      {[
        <div key="a">
          <p className="lb-lead">The Indian Racing Festival has taken the FIA-certified F4 Indian Championship and the Indian Racing League on the road: Coimbatore, Chennai, the Buddh International Circuit for the first time in 13 years, and a brand-new Navi Mumbai night street circuit for the finale.</p>
          <ol className="lb-rows races">
            {[...RACES].sort((a, b) => a.start.localeCompare(b.start)).map((r) => { const s = status(r, today, nextKey); return (
              <li key={r.start + r.series} className={'st-' + s}><Dot s={s} /><time>{fmt(r.start)}{r.end !== r.start ? '–' + fmt(r.end) : ''}</time><div><b>{r.series}</b><span>{r.place}</span><em>{r.note}</em></div><u>{LABEL[s]}</u></li>
            ) })}
          </ol>
          <p className="lb-aside"><b>Also running:</b> the Indian National Rally Championship (Chennai, Indore, Coimbatore, with a Coorg round still to come), the MRF Formula 2000 single-seater series (the series formerly known as the MRF Challenge), and the one-make Royal Enfield Continental GT Cup on two wheels.</p>
        </div>,
        <div key="l">
          <p className="lb-lead">I checked every stage of the Navigator’s ladder against 2025–26 reporting. Several names from the original design are out of date, so the Navigator now uses current names. Costs and timelines remain estimates.</p>
          <ol className="lb-rows">{LADDER_CHECK.map(([st, n, t]) => (<li key={n}><Dot s={st} /><time>{n}</time><p>{t}</p></li>))}</ol>
        </div>,
        <div key="b"><p className="lb-lead">Will Formula 1 come back to India? Here is what is confirmed, and what is only a claim.</p><Rows rows={F1_TIMELINE} /></div>,
        <div key="c">
          <p className="lb-lead">Indians at the top of the ladder right now.</p>
          <ol className="lb-rows">
            <li><Dot s="ok" /><time>2026</time><p><b>Kush Maini</b> raced Formula 2 with ART Grand Prix and is Alpine’s test and reserve driver. He has said his race-seat goal is on hold and stays with Alpine for 2027. He sat ninth in the F2 standings in early October.</p></li>
            <li><Dot s="ok" /><time>All time</time><p>Only two Indians have raced in a Formula 1 Grand Prix: Narain Karthikeyan and Karun Chandhok.</p></li>
            <li><Dot s="no" /><time>Gap</time><p>The Formula Regional Indian Championship was announced years ago as a rung between F4 and the international ladder, but it has not yet been raced. Indian drivers still go abroad for that step.</p></li>
          </ol>
        </div>,
        <Sources key="d" list={SRC_INDIA} />,
      ]}
    </Board>
  )
}
