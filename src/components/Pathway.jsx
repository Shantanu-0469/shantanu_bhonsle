import { useState } from 'react'
import GlobalMap from './GlobalMap.jsx'

const ID = { 'Micro Max': 'micro', 'Mini Max': 'mini', 'Junior Max': 'junior', 'Senior Max': 'senior', 'LGB Formula 4': 'f1600', 'F4 Indian Championship': 'eurojk', 'MRF Formula 2000': 'mrf', 'Formula Regional': 'frac', 'FIA F3': 'f3', 'Formula 2': 'f2', 'Formula 1': 'f1' }

const S = {
  micro: { n: 'Micro Max', tag: 'KARTING', age: 'Age 7–11', cost: '₹3L – ₹6L', dur: '1–3 years',
    d: 'The first step on the racing ladder. Micro Max is a small, single-speed kart class designed to teach car control, race craft, and competitive instinct in a safe environment. This is where champions begin.',
    move: ['Consistent podium finishes at national level', 'Physical fitness assessment (height/weight requirements)', 'Upgrade to FMSCI Junior Kart License', 'Strong coaching relationship established'],
    who: ['Kush Maini — Started Micro Max aged 9 in Coimbatore', 'Ruhaan Alva — Multiple national champion, Micro to Senior'],
    real: 'Of ~800 active Micro Max drivers in India, roughly 40 reach national championship finals annually. About 8–12 make a serious transition to Mini Max.' },
  mini: { n: 'Mini Max', tag: 'KARTING', age: 'Age 10–13', cost: '₹5L – ₹10L', dur: '1–2 years',
    d: 'Mini Max bridges cadet karting and serious competition. The Rotax Mini Max engine produces more power than Micro, and racing becomes genuinely physical. National rankings here directly affect which academies and manufacturers take notice.',
    move: ['Top 3 national ranking consistently', 'Physical development — you need the strength for Junior Max', 'Coach + team relationship that can scale with your ambitions', 'Begin approaching sponsorships: local businesses, family networks'],
    who: ['Jehan Daruvala — Highly competitive Mini Max before transitioning to Senior', 'Arjun Maini — Strong Mini Max record before his European move'],
    real: 'Approximately 600 competitive Mini Max drivers in India. Fewer than 20 per year make a financially meaningful move to Junior Max with proper coaching.' },
  junior: { n: 'Junior Max', tag: 'KARTING', age: 'Age 12–15', cost: '₹8L – ₹18L', dur: '1–3 years',
    d: 'Junior Max is where the talent pool thins dramatically. You’re racing faster karts, covering more ground, and being evaluated by talent spotters from Indian academies. This is also the first level where international comparison becomes meaningful — Rotax World Finals exist, and your lap times can be benchmarked globally.',
    move: ['National championship title or consistent top 3', 'Invitation to MRF/JK Tyre academy assessment', 'Complete at least one international event (Rotax World Finals, if qualified)', 'Karting resume with data, video, coach reference'],
    who: ['Kush Maini — Won multiple national Junior Max titles, caught attention of European teams', 'Nayan Chatterjee — National champion, transitioned to Euro JK'],
    real: 'Roughly 400 Junior Max drivers active nationally. Fewer than 10 receive any form of academy support or transition to car racing with proper backing annually.' },
  senior: { n: 'Senior Max', tag: 'KARTING', age: 'Age 15+', cost: '₹12L – ₹25L', dur: '1–2 years',
    d: 'Senior Max is the final karting level before transitioning to car racing. This is also the fork point: you can move into Indian national car racing (JK Tyre series), or — if results and budget allow — go directly to international F4 or Formula Regional. Many elite Indian drivers did both: one year national racing to learn car dynamics, then international.',
    move: ['National Senior Max championship (ideally, or top-3 minimum)', 'FMSCI Class C Race License (required for car racing)', 'Formal evaluation from JK Tyre, MRF, or international F4 team', 'Budget clarity for car racing: ₹15–150L per year depending on route'],
    who: ['Jehan Daruvala — Karted at senior level before moving directly to European F4', 'Arjun Maini — Senior karting before JK Tyre → international progression'],
    real: 'This is the real filter. Of ~250 Senior Max drivers active in India, fewer than 5 per year make a financially sustainable transition to car racing with genuine results expectations.' },
  f1600: { n: 'LGB Formula 4', tag: 'STAGE 5', age: 'Age 15+', cost: '₹15L – ₹35L', dur: '1–2 years',
    d: 'The intermediate single-seater class of the national championship run by JK Tyre and CTR: a step between karting and the FIA-certified F4 Indian Championship. Its 2025 title was decided at Kari Motor Speedway in Coimbatore.',
    move: ['Top-three finishes in LGB Formula 4', 'Evaluation drives with F4 Indian Championship teams', 'A budget plan for the FIA-certified F4 level (₹40–80L a year in the design estimate)', 'A professional media presence for sponsors'],
    who: ['Dhruvh Goswami — 2025 LGB Formula 4 national champion, an 18-year-old from Bengaluru'],
    real: 'The national championship changed shape in 2026: one unified title, a record 137 driver and rider registrations in round 1, and 11 categories on track. Entry numbers per class are not published, so ask the organisers.' },
  eurojk: { n: 'F4 Indian Championship', tag: 'STAGE 6', age: 'Age 15+', cost: '₹40L – ₹80L', dur: '1–2 years',
    d: 'The FIA-certified Formula 4 championship of the Indian Racing Festival, part of the FIA single-seater pathway. Its 2026 season runs from September in Coimbatore, through Chennai and the Buddh International Circuit, to a Navi Mumbai night-race finale on 5–6 December.',
    move: ['Strong results in LGB Formula 4 or national karting', 'Confirm entry requirements with the organisers and FMSCI', 'A budget plan: ₹40–80L a year in the design estimate', 'A professional media presence for sponsors'],
    who: ['Nayan Chatterjee — won Euro JK 18 races in 2018, the national step that came before today’s F4 level'],
    real: 'The field is international. In one 2025 round, 11 of 15 F4 Indian Championship drivers came from abroad, and the first Buddh races of 2026 were won by drivers from South Africa and the USA.' },
  mrf: { n: 'MRF Formula 2000', tag: 'NATIONAL', age: 'Age 16+', cost: '₹60L – ₹1.2Cr', dur: '1–2 years',
    d: 'MRF’s single-seater championship, run for years as the MRF Challenge and now as MRF Formula 2000. It is one of India’s highest-profile national single-seater series, and its 2025–26 season ran into early 2026.',
    move: ['A top-three championship result plus MRF-backing support', 'Formula Regional team approaches in the Middle East or Europe', 'Alternatively, FIA-certified F4 evaluation drives abroad', 'A budget plan: ₹1.5–3Cr a year for Formula Regional (design estimate)'],
    who: ['Confirm recent graduates of the series with the organisers, because grids change every season.'],
    real: 'Grid sizes and scholarship numbers are not published, so confirm with MRF and FMSCI.' },
  f4: { n: 'Intl. F4', tag: 'STAGE 8', age: 'Age 15–18', cost: '₹80L – ₹1.5Cr', dur: '1–2 years',
    d: 'Direct entry to international Formula 4: FIA-certified championships such as Italian F4. In 2026, UAE4 Series (formerly F4 UAE) runs without FIA certification, F4 South East Asia’s season was cancelled in June, and ADAC F4 ended after 2022. Check each series’ FIA status and season before you commit.',
    move: ['A top-five championship finish, ideally top three', 'FIA Super Licence points start in FIA-certified F4 championships', 'Formula Regional team approaches with your results', 'A budget of ₹1.5–2Cr secured before you commit (design estimate)'],
    who: ['Indian drivers regularly race abroad at this level. Check recent entry lists for current names.'],
    real: 'The landscape changes every season. Confirm the series is FIA-certified and actually running before you plan around it.' },
  frac: { n: 'Formula Regional', tag: 'REGIONAL FORMULA', cost: '₹1.5Cr – ₹3Cr', dur: '1–2 years' },
  f3: { n: 'FIA F3', tag: 'ELITE', age: 'Age 16–22', cost: '₹3Cr – ₹6Cr', dur: '1–2 years',
    d: 'The FIA Formula 3 Championship races as a Formula 1 support series, meaning 9 weekends at legendary F1 circuits — Bahrain, Monaco, Silverstone, Monza. The Tatuus F3 T-318 is a serious racing car. You are now competing with Europe’s best junior talent and being watched by every F1 junior academy. This is where Daruvala proved himself before his F2 move.',
    move: ['Top 10 championship finish (minimum); top 5 for serious F2 interest', 'F1 junior academy backing (Ferrari, Red Bull, Alpine, Mercedes)', 'FIA Super License points: 12+ from F3 top finish', 'Budget: ₹8–15Cr/year for F2'],
    who: ['Jehan Daruvala — Prema F3 2020, P5 overall — led to Carlin F2 seat', 'Kush Maini — Campos F3 2021–22, strong qualifying performances'],
    real: 'FIA F3 has 30 seats total across 10 teams. Indian representation: 1–2 drivers per season in recent years. Reaching this level from karting in India typically costs ₹15–30 Crore cumulative.' },
  f2: { n: 'Formula 2', tag: 'ELITE', age: 'Age 18–25', cost: '₹8Cr – ₹15Cr', dur: '1–3 years',
    d: 'FIA Formula 2 is the final rung before Formula 1. Every seat is watched by every F1 team. The Dallara F2 2024 with Mecachrome engine is a 620bhp car. All testing is restricted — you must learn the car in the race weekend. Jehan Daruvala and Kush Maini have both competed here, representing India at the highest level below F1.',
    move: ['F2 race win or championship podium', 'F1 team contract (requires 40 FIA Super License points + seat availability)', 'Or: IndyCar / WEC factory program evaluation'],
    who: ['Jehan Daruvala — Carlin F2 2021–22, multiple wins, Red Bull reserve consideration', 'Kush Maini — Invicta Racing F2 2023–24, competitive campaigns'],
    real: 'There are only 22 F2 seats. Of ~300 active FIA F3 drivers globally, roughly 11 make it per year. Total career spend to reach F2 from Indian karting: ₹20–40 Crore.' },
  f1: { n: 'Formula 1', tag: 'ELITE', age: 'Age 18+', cost: '₹30Cr – ₹100Cr', dur: 'Career',
    d: 'Formula 1: 20 drivers, 24 races, 20+ countries. The most watched annual sporting series on earth. Getting here from India requires not just exceptional driving — it requires a confluence of results, timing, funding, political backing within F1 teams, and some luck. Narain Karthikeyan and Karun Chandhok are the only Indians to have raced in F1.',
    move: ['You’ve made it. The journey continues, not the ladder.'],
    who: ['Narain Karthikeyan — First Indian F1 driver (2005, 2011–12) — Jordan, HRT', 'Karun Chandhok — F1 2010–11 — HRT, Lotus — also FMSCI advisor'],
    real: 'There are 20 F1 seats. In any given year, 2–4 are “open” to new talent. The probability of any karting child reaching F1 globally is estimated at 1 in 20,000. From India, no one has done it from the grassroots pathway yet.' },
}

const CALC = {
  'National Karting Champion': { rows: [['Micro Max', '₹3L–₹6L/yr'], ['Mini Max', '₹5L–₹10L/yr'], ['Junior Max', '₹8L–₹18L/yr'], ['Senior Max', '₹12L–₹25L/yr']], total: '₹35L–₹75L', span: 'Total over 4–6 years' },
  'National Car Racing Champion': { rows: [['Micro Max', '₹3L–₹6L/yr'], ['Mini Max', '₹5L–₹10L/yr'], ['Junior Max', '₹8L–₹18L/yr'], ['Senior Max', '₹12L–₹25L/yr'], ['Formula 1600', '₹15L–₹35L/yr'], ['Euro JK 18', '₹40L–₹80L/yr']], total: '₹80L–₹2Cr', span: 'Total over 5–9 years' },
  'FIA Formula 2 Driver': { rows: [['FIA F3', 'reaching it costs ₹15–30 Crore cumulative'], ['Formula 2', '₹8Cr–₹15Cr/yr']], total: '₹20–40 Crore', span: 'Total career spend to reach F2 from Indian karting' },
}

const FUND = [['🏭', 'MRF / JK Tyre support', 'Real programs — but require dominant results first.'], ['🏦', 'Corporate sponsorship', 'Almost non-existent. Cricket dominates all budgets.'], ['🌐', 'FIA scholarships', 'FIA Girls on Track and other programs are real. Often overlooked.'], ['👨‍👩‍👦', 'Family funding', '95% of Indian racing careers. Plan it, don’t wing it.']]

function Stage({ id, open, setOpen, route }) {
  const s = S[id]
  const on = open === id
  const isNext = route && ID[route.next] === id
  const isGoal = route && ID[route.end] === id
  const mark = isNext ? '★ YOUR NEXT STEP' : isGoal ? '🏁 YOUR GOAL' : null
  return (
    <div className={'pw-stage' + (mark ? ' star' : '') + (on ? ' on' : '')}>
      <button type="button" onClick={() => s.d && setOpen(on ? null : id)} aria-expanded={on} disabled={!s.d}>
        <span className="pw-tag">{mark || s.tag}{s.age ? ' · ' + s.age : ''}</span>
        <b>{s.n}</b>
        <span className="pw-cd"><span><small>COST / YEAR</small>{s.cost}</span><span><small>DURATION</small>{s.dur}</span></span>
      </button>
      {on && (
        <div className="pw-detail">
          <p>{s.d}</p>
          <small>TO MOVE FORWARD</small>
          <ul className="chk">{s.move.map((m) => <li key={m}>{m}</li>)}</ul>
          <small>INDIANS WHO DID THIS</small>
          <ul>{s.who.map((m) => <li key={m}>{m}</li>)}</ul>
          <div className="pw-real"><small>REALITY CHECK</small>{s.real}</div>
        </div>
      )}
    </div>
  )
}

export default function Pathway({ route }) {
  const [open, setOpen] = useState(null)
  const [tab, setTab] = useState('National Karting Champion')
  const [globe, setGlobe] = useState(false)
  const c = CALC[tab]
  const St = (id) => <Stage key={id} id={id} open={open} setOpen={setOpen} route={route} />
  return (
    <div className="pw">
      <small className="pw-eyebrow">THE FULL PATHWAY</small>
      <h5>Every stage, every detail.</h5>
      <p>Tap any stage to see costs, requirements, and real Indian driver examples. Your next step and your goal are marked.</p>

      <small className="pw-sec">KARTING</small>
      {['micro', 'mini', 'junior', 'senior'].map(St)}

      <div className="pw-split"><b>⑂ Path splits here</b>After Senior Max, the path splits. Choose domestic (lower cost, India-based) or international (faster, more expensive).</div>
      <div className="pw-cols">
        <div><small className="pw-sec dom">DOMESTIC ROUTE — India</small>{['f1600', 'eurojk', 'mrf'].map(St)}</div>
        <div><small className="pw-sec intl">INTERNATIONAL ROUTE — Overseas</small>{['f4'].map(St)}</div>
      </div>

      <div className="pw-merge">Paths merge → FRAC</div>
      {St('frac')}
      <small className="pw-sec">THE ELITE TIER</small>
      {['f3', 'f2', 'f1'].map(St)}

      <div className="pw-more">
        <small className="pw-eyebrow">EXPLORE MORE</small>
        <h5>The full picture.</h5>
        <div className="pw-facts">
          {[['~800', 'children start karting yearly'], ['~5', 'reach national car racing'], ['₹3L', 'minimum to start seriously (first year of Micro Max)'], ['2', 'Indians ever raced in F1: Karthikeyan & Chandhok'], ['95%', 'self-funded careers']].map(([a, b]) => (<div key={a}><b>{a}</b><span>{b}</span></div>))}
        </div>

        <small className="pw-sec">TOTAL COST CALCULATOR</small>
        <div className="pw-tabs">{Object.keys(CALC).map((k) => (<button type="button" key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{k}</button>))}</div>
        <div className="pw-calc">
          {c.rows.map(([a, b]) => (<div key={a}><span>{a}</span><b>{b}</b></div>))}
          <div className="tot"><span>{c.span}</span><b>{c.total}</b></div>
        </div>

        <small className="pw-sec">HOW RACING ACTUALLY GETS FUNDED</small>
        <div className="pw-fund">{FUND.map(([e, t, d]) => (<div key={t}><i>{e}</i><b>{t}</b><span>{d}</span></div>))}</div>

        <button type="button" className="pw-globe" onClick={() => setGlobe(!globe)} aria-expanded={globe}><i>🌍</i><div><b>See where India fits globally.</b><span>27 racing series worldwide. Compare the Indian ladder against Formula 3, WEC, IndyCar, and more.</span></div><em>{globe ? 'Close Global Map ↑' : 'Open Global Map →'}</em></button>
        {globe && <GlobalMap route={route} />}
        <p className="nv-note">Data sourced from FMSCI, JK Tyre Motorsport, MRF Challenge, and FIA publications. Cost estimates are indicative.</p>
      </div>
    </div>
  )
}
