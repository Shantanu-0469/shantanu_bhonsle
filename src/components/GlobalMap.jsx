import { useState } from 'react'

const LINES = {
  open: ['#e63946', 'Open-wheel ladder'],
  india: ['#fb923c', 'India domestic'],
  indy: ['#ff7a59', 'North America & Japan open-wheel'],
  endu: ['#38bdf8', 'Endurance & sportscars'],
  tour: ['#f59e0b', 'Touring & stock cars'],
  rally: ['#34d399', 'Rally & off-road'],
  bike: ['#a78bfa', 'Two wheels'],
}

// [id, name, x, y, line, region, tier, description, cost (from the Navigator design, where mapped)]
const ST = [
  ['rotax', 'Rotax MAX', 70, 200, 'open', 'Global', 'Grassroots', 'The kart classes behind India’s Micro, Mini, Junior and Senior Max. National series worldwide feed an annual Rotax World Finals, the first place your lap times can be compared globally.', '₹3L – ₹25L / yr (Micro to Senior)'],
  ['fiakart', 'FIA Karting', 70, 280, 'open', 'Global', 'Grassroots', 'World-championship level karting, run by the FIA. A route for karters aiming at international single-seaters.'],
  ['f1600', 'LGB Formula 4', 230, 120, 'india', 'India', 'Domestic', 'The intermediate single-seater class of the JK Tyre national championship, a step toward the FIA-certified F4 Indian Championship.', '₹15L – ₹35L / yr'],
  ['novice', 'JK Tyre Novice Cup', 330, 120, 'india', 'India', 'Domestic', 'A single-seater novice series inside the national championship, a first step in car racing for young drivers.'],
  ['mrf', 'MRF F2000', 430, 120, 'india', 'India', 'Domestic', 'The series formerly known as the MRF Challenge, now run as MRF Formula 2000. In your design it is the national step that has led to F4 and Formula Regional seats abroad.', '₹60L – ₹1.2Cr / yr'],
  ['f4in', 'F4 Indian Ch.', 230, 60, 'india', 'India', 'Domestic', 'India’s FIA-certified Formula 4 championship, run alongside the Indian Racing League. The 2026 season runs from September in Coimbatore, through Chennai and the Buddh circuit, to a Navi Mumbai night-race finale on 5–6 December.', '₹40L – ₹80L / yr'],
  ['irl', 'Indian Racing League', 330, 60, 'india', 'India', 'Domestic', 'A franchise-based racing league with city teams, racing alongside the F4 Indian Championship. Its 2026 season includes the first FIA-level racing at the Buddh International Circuit in 13 years.'],
  ['inrc', 'Indian Nat. Rally', 230, 540, 'rally', 'India', 'Domestic', 'India’s national rally championship, run under FMSCI. The 2026 MRF FMSCI season has visited Chennai, Indore and Coimbatore, with a Coorg round still to come.'],
  ['f4', 'Intl. F4', 330, 200, 'open', 'Europe · Middle East', 'Junior', 'FIA-certified Formula 4 championships such as Italian F4. In 2026, UAE4 Series runs without FIA certification, F4 South East Asia was cancelled, and ADAC F4 ended after 2022. FIA Super Licence points start at this level.', '₹80L – ₹1.5Cr / yr'],
  ['fregional', 'Formula Regional', 450, 200, 'open', 'Middle East · Europe', 'Junior', 'FIA Formula Regional championships, such as the Formula Regional Middle East and European championships. The Formula Regional Asian Championship ran from 2018 to 2022 and no longer exists, and India’s own Formula Regional Indian Championship has been announced but never raced.', '₹1.5Cr – ₹3Cr / yr'],
  ['f3', 'FIA F3', 570, 200, 'open', 'Europe', 'Feeder', 'A Formula 1 support series: nine weekends at circuits like Bahrain, Monaco, Silverstone and Monza, watched by every F1 junior academy.', '₹3Cr – ₹6Cr / yr'],
  ['f2', 'Formula 2', 690, 200, 'open', 'Europe', 'Feeder', 'The final rung before Formula 1, with a 620bhp car and only 22 seats. Your design also names IndyCar and WEC factory programs as alternatives from here.', '₹8Cr – ₹15Cr / yr'],
  ['f1', 'Formula 1', 810, 200, 'open', 'Global', 'Elite', '20 drivers, 24 races, 20+ countries. Narain Karthikeyan and Karun Chandhok are the only Indians to have raced here. India’s government is working toward a return around 2028, but Formula 1 has not confirmed a date.', '₹30Cr – ₹100Cr / yr'],
  ['indynxt', 'Indy NXT', 570, 290, 'indy', 'North America', 'Feeder', 'The top rung of IndyCar’s own feeder ladder, formerly Indy Lights.'],
  ['indycar', 'IndyCar', 690, 290, 'indy', 'North America', 'Elite', 'North America’s top open-wheel series, home of the Indianapolis 500. Named in your Formula 2 stage as an alternative to F1.'],
  ['superformula', 'Super Formula', 810, 290, 'indy', 'Japan', 'Elite', 'Japan’s top single-seater championship.'],
  ['formulae', 'Formula E', 930, 290, 'indy', 'Global', 'Elite', 'The all-electric single-seater world championship. Mahindra Racing is an Indian-owned team in the series.'],
  ['gtwc', 'GT World Challenge', 330, 410, 'endu', 'Europe · Asia · Americas', 'Pro-am', 'GT3 sprint and endurance racing across three continents, run by SRO.'],
  ['elms', 'Euro Le Mans Series', 450, 410, 'endu', 'Europe', 'Pro-am', 'Prototype and GT endurance racing across Europe.'],
  ['imsa', 'IMSA', 570, 410, 'endu', 'North America', 'Elite', 'North America’s top sports-car series, including the Daytona 24 Hours.'],
  ['wec', 'FIA WEC', 690, 410, 'endu', 'Global', 'Elite', 'Global endurance racing, including the 24 Hours of Le Mans. Named in your Formula 2 stage as a factory-program alternative.'],
  ['dtm', 'DTM', 450, 480, 'tour', 'Germany', 'Elite', 'Germany’s GT3-based touring championship.'],
  ['supercars', 'Supercars', 570, 480, 'tour', 'Australia', 'Elite', 'Australia’s V8 touring-car championship, centred on Bathurst.'],
  ['nascar', 'NASCAR Cup', 690, 480, 'tour', 'North America', 'Elite', 'America’s top stock-car series, mostly oval racing.'],
  ['wrc', 'FIA WRC', 450, 540, 'rally', 'Global', 'Elite', 'Rallying’s top level, on gravel, tarmac and snow stages around the world.'],
  ['dakar', 'Dakar Rally', 570, 540, 'rally', 'Saudi Arabia', 'Elite', 'A multi-week off-road endurance rally for cars, trucks and bikes.'],
  ['motogp', 'MotoGP', 810, 540, 'bike', 'Global', 'Elite', 'The premier motorcycle road-racing world championship. India hosted its first and so far only round at the Buddh International Circuit in 2023, and it has not returned. A separate ladder from cars.'],
]
const LADDER = ['rotax', 'f1600', 'f4in', 'mrf', 'f4', 'fregional', 'f3', 'f2', 'f1']
const START = { 'Micro Max': 'rotax', 'Mini Max': 'rotax', 'Senior Max': 'rotax', 'LGB Formula 4': 'f1600', 'MRF Formula 2000': 'mrf', 'Formula Regional': 'fregional' }
const END = { 'Formula 1': 'f1', 'Formula 2': 'f2', 'FIA F3': 'f3', 'Formula Regional': 'fregional', 'MRF Formula 2000': 'mrf', 'F4 Indian Championship': 'f4in', 'LGB Formula 4': 'f1600', 'Junior Max': 'rotax', 'Senior Max': 'rotax' }
function routeSet(route) {
  if (!route) return LADDER
  const a = LADDER.indexOf(START[route.next] || 'rotax'), b = LADDER.indexOf(END[route.end] || 'f1')
  const seg = LADDER.slice(Math.min(a, b), Math.max(a, b) + 1)
  return seg.length ? seg : [LADDER[a]]
}
const TRACKS = [
  ['open', [[70, 200], [810, 200]]], ['india', [[70, 200], [70, 60], [330, 60]]], ['india', [[70, 120], [430, 120], [450, 200]]],
  ['indy', [[450, 200], [480, 290], [930, 290]]], ['endu', [[70, 410], [690, 410]]], ['tour', [[70, 480], [690, 480]]],
  ['rally', [[70, 540], [570, 540]]], ['bike', [[750, 540], [810, 540]]],
]

export default function GlobalMap({ route }) {
  const MINE = routeSet(route)
  const [mode, setMode] = useState('full')
  const [sel, setSel] = useState(MINE[MINE.length - 1])
  const s = ST.find((x) => x[0] === sel)
  const on = (id) => mode === 'full' || MINE.includes(id)
  return (
    <div className="gm">
      <small className="pw-eyebrow">THE GLOBAL MAP</small>
      <h5>See where India fits globally.</h5>
      <p>27 racing series worldwide, drawn like a metro map. Every line starts at the karting hub. Tap any station.</p>
      <div className="pw-tabs">
        <button type="button" className={mode === 'full' ? 'on' : ''} onClick={() => setMode('full')}>🌍 Full Global Map</button>
        <button type="button" className={mode === 'mine' ? 'on' : ''} onClick={() => setMode('mine')}>✦ Your Personalised Map</button>
      </div>
      <div className="gm-scroll">
        <svg viewBox="0 0 975 590" role="group" aria-label="Metro-style map of 27 racing series">
          <line x1="70" y1="200" x2="70" y2="540" stroke="#e8e4da" strokeWidth="6" strokeLinecap="round" opacity=".5" />
          <line x1="690" y1="200" x2="690" y2="410" stroke="#fff" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" opacity=".8" />
          <text x="702" y="350" className="gm-note">F2 → IndyCar / WEC</text>
          {TRACKS.map(([l, pts], i) => (<polyline key={i} points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={LINES[l][0]} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" opacity={mode === 'full' ? 0.9 : 0.28} />))}
          {ST.map(([id, name, x, y, l, , tier]) => {
            const big = tier === 'Elite' || tier === 'Feeder'
            const left = id === 'rotax' || id === 'fiakart'
            return (
              <g key={id} className={'gm-st' + (sel === id ? ' sel' : '')} opacity={on(id) ? 1 : 0.22} tabIndex={0} role="button" aria-label={name} onClick={() => setSel(id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(id)}>
                <circle cx={x} cy={y} r="22" fill="transparent" />
                <circle cx={x} cy={y} r={big ? 11 : 8} fill="#050507" stroke={LINES[l][0]} strokeWidth="4" />
                {MINE.includes(id) && mode === 'mine' && <circle cx={x} cy={y} r="17" fill="none" stroke="#fff" strokeWidth="1.5" />}
                <text x={left ? x + 16 : x} y={left ? y + 4 : y - 18} textAnchor={left ? 'start' : 'middle'} className="gm-lbl">{name}</text>
              </g>
            )
          })}
          <text x="52" y="578" className="gm-note">KARTING HUB</text>
        </svg>
      </div>
      <div className="gm-legend">{Object.values(LINES).map(([c, n]) => (<span key={n}><i style={{ background: c }} />{n}</span>))}</div>
      <div className="gm-panel">
        <div className="gm-chips"><span>{s[5]}</span><span>{s[6]}</span><span style={{ borderColor: LINES[s[4]][0], color: LINES[s[4]][0] }}>{LINES[s[4]][1]}</span>{MINE.includes(s[0]) && <span className="mine">★ On your route</span>}</div>
        <h6>{s[1]}</h6>
        <p>{s[7]}</p>
        <div className="gm-cost"><small>COST</small>{s[8] || 'Not yet mapped in this design'}</div>
      </div>
      <p className="nv-note">Costs are only shown where your Indian ladder maps them. The Global Map is a new screen designed after the original file; check each series’ details before publishing.</p>
    </div>
  )
}
