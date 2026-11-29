import { useEffect, useRef, useState } from 'react'

const oct = (cx, cy, r, rot = 22.5) => Array.from({ length: 8 }, (_, k) => { const a = ((rot + 45 * k) * Math.PI) / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1) }).join(' ')

function Provenance() {
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="Provenance: a tamper-evident seal built from concentric rings">
      <rect width="800" height="320" fill="#14211a" />
      <g fill="none" stroke="#f1ede3">
        {Array.from({ length: 9 }, (_, i) => (<circle key={i} cx="590" cy="150" r={26 + i * 13} strokeWidth="1" opacity={0.18 + i * 0.05} />))}
        <circle cx="590" cy="150" r="104" stroke="#cdb98a" strokeWidth="3.5" strokeDasharray="570 84" strokeLinecap="round" transform="rotate(-70 590 150)" />
        <circle cx="590" cy="150" r="70" stroke="#cdb98a" strokeWidth="1.5" strokeDasharray="2 6" />
      </g>
      <circle cx="590" cy="150" r="7" fill="#cdb98a" />
      <text x="590" y="306" textAnchor="middle" className="cv-m" fill="#cdb98a">ID · 7F3A-92C1 · NON-TRANSFERABLE</text>
      <g stroke="#f1ede3" strokeWidth="3" fill="none" strokeLinecap="square">
        <path d="M70 100 V70 H100" /><path d="M330 70 H360 V100" /><path d="M70 230 V260 H100" /><path d="M330 260 H360 V230" />
      </g>
      <rect x="168" y="128" width="94" height="64" fill="none" stroke="#cdb98a" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="215" cy="160" r="9" fill="none" stroke="#cdb98a" strokeWidth="1.5" />
      <text x="70" y="52" className="cv-m" fill="#f1ede3" opacity=".7">PHOTO 3 OF 6 · HARDWARE CLOSE-UP</text>
      <text x="70" y="296" className="cv-m" fill="#f1ede3" opacity=".55">THE PROOF MUST BE AS HARD TO FAKE AS THE ITEM</text>
    </svg>
  )
}

function Circuit() {
  const path = useRef(null)
  const [pts, setPts] = useState([])
  useEffect(() => {
    const el = path.current
    if (!el) return
    const L = el.getTotalLength()
    setPts(Array.from({ length: 9 }, (_, i) => el.getPointAtLength((L * i) / 9)))
  }, [])
  const d = 'M150 230 C150 120 270 70 350 120 S480 235 545 175 S705 55 690 150 S570 280 420 256 S150 300 150 230 Z'
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="India Motorsport Navigator: a racing circuit with nine steps">
      <defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stopColor="#e63946" /><stop offset="1" stopColor="#ff7a59" /></linearGradient></defs>
      <rect width="800" height="320" fill="#0b0b0e" />
      <g stroke="#fff" opacity=".05">{Array.from({ length: 14 }, (_, i) => (<line key={i} x1={i * 60} y1="0" x2={i * 60} y2="320" />))}</g>
      <path d={d} fill="none" stroke="#24161a" strokeWidth="26" strokeLinejoin="round" />
      <path ref={path} d={d} fill="none" stroke="url(#cg)" strokeWidth="5" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 9" opacity=".6" />
      {pts.map((p, i) => (<g key={i}><circle cx={p.x} cy={p.y} r={i === 0 ? 9 : 6} fill="#0b0b0e" stroke={i === 0 ? '#fff' : '#38bdf8'} strokeWidth="2.5" /></g>))}
      <text x="48" y="64" className="cv-big" fill="#fff">9 steps.</text>
      <text x="48" y="90" className="cv-m" fill="#9a9aa5">MICRO MAX → FORMULA 1</text>
      <text x="48" y="292" className="cv-m" fill="#e63946">₹3L A YEAR → ₹100Cr</text>
      <text x="48" y="310" className="cv-m" fill="#6c6c76">3–5 OF EVERY 1000 REACH NATIONAL CAR RACING</text>
    </svg>
  )
}

function Corner() {
  const rows = [['MMA INDIA', 'DISPUTED HISTORY', '#f59e0b'], ['AIMMAF', 'FEE OVERCHARGE ON RECORD', '#ef4444'], ['MMA-SFI', 'ACTIVE COURT LITIGATION', '#ef4444']]
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="Corner: a fighting cage and three federation flags">
      <rect width="800" height="320" fill="#170f10" />
      <polygon points={oct(600, 160, 128)} fill="none" stroke="#f1ede3" strokeWidth="3" />
      <polygon points={oct(600, 160, 100)} fill="none" stroke="#f1ede3" strokeWidth="1" opacity=".35" />
      <polygon points={oct(600, 160, 70)} fill="none" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 6" opacity=".7" />
      <text x="600" y="166" textAnchor="middle" className="cv-big" fill="#f1ede3" opacity=".9">?</text>
      {rows.map(([a, b, c], i) => (
        <g key={a} transform={`translate(60 ${72 + i * 66})`}>
          <rect width="360" height="50" fill="#221516" /><rect width="6" height="50" fill={c} />
          <text x="22" y="22" className="cv-s" fill="#f1ede3">{a}</text>
          <text x="22" y="39" className="cv-m" fill={c}>{b}</text>
        </g>
      ))}
      <text x="60" y="48" className="cv-m" fill="#f1ede3" opacity=".6">YOU JUST GOT A FIGHT OFFER · SIGN BY FRIDAY</text>
      <text x="60" y="296" className="cv-m" fill="#f1ede3" opacity=".5">14 INTERVIEWS · FIVE FEDERATIONS · ONE DECISION</text>
    </svg>
  )
}

function Verify() {
  const bars = [['LOW', 54, 0.35, 'Tab to accept'], ['MEDIUM', 104, 0.65, 'Show the why'], ['HIGH', 172, 1, 'Needs review']]
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="Trust, But Verify: friction rising with risk">
      <rect width="800" height="320" fill="#15171c" />
      <line x1="60" y1="256" x2="460" y2="256" stroke="#f1ede3" strokeWidth="1" opacity=".4" />
      {bars.map(([l, h, o, t], i) => (
        <g key={l}>
          <rect x={80 + i * 130} y={256 - h} width="96" height={h} fill="#cdb98a" opacity={o} />
          <text x={128 + i * 130} y="278" textAnchor="middle" className="cv-m" fill="#f1ede3">{l}</text>
          <text x={128 + i * 130} y={248 - h} textAnchor="middle" className="cv-m" fill="#cdb98a">{t}</text>
        </g>
      ))}
      <text x="60" y="52" className="cv-m" fill="#f1ede3" opacity=".6">FRICTION SHOULD SCALE WITH RISK</text>
      <g fontFamily="ui-monospace,Menlo,monospace" fontSize="11.5">
        <rect x="505" y="70" width="255" height="180" rx="6" fill="#0d0f13" />
        <text x="524" y="98" fill="#86efac">+ if (!EMAIL_RE.test(email))</text>
        <text x="524" y="116" fill="#86efac">+   throw new Error()</text>
        <rect x="524" y="124" width="104" height="20" fill="none" stroke="#86efac" /><text x="534" y="138" fontSize="10" fill="#86efac">AI · REVIEWED</text>
        <text x="524" y="176" fill="#fbbf24">+ if (!user.isAdmin)</text>
        <text x="524" y="194" fill="#fbbf24">+   return false</text>
        <rect x="524" y="202" width="124" height="20" fill="none" stroke="#fbbf24" /><text x="534" y="216" fontSize="10" fill="#fbbf24">AI · UNREVIEWED</text>
      </g>
      <text x="505" y="278" className="cv-m" fill="#f1ede3" opacity=".5">SAME PIXELS · SAME GESTURE</text>
      <text x="505" y="294" className="cv-m" fill="#f1ede3" opacity=".5">DIFFERENT CONSEQUENCES</text>
    </svg>
  )
}

function Comish() {
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="Comish: five commission slots, three open">
      <rect width="800" height="320" fill="#f3ece0" />
      <circle cx="710" cy="40" r="120" fill="#e8795c" opacity=".14" /><circle cx="90" cy="300" r="90" fill="#e8795c" opacity=".1" />
      {Array.from({ length: 5 }, (_, i) => (i < 3
        ? <circle key={i} cx={140 + i * 130} cy="150" r="44" fill="#e8795c" />
        : <circle key={i} cx={140 + i * 130} cy="150" r="44" fill="none" stroke="#e8795c" strokeWidth="3" strokeDasharray="6 8" />))}
      <text x="140" y="60" className="cv-s" fill="#3b2f27">3 of 5 slots open</text>
      <g transform="translate(140 236)">
        <rect width="170" height="38" rx="19" fill="#3b2f27" /><text x="85" y="24" textAnchor="middle" className="cv-m" fill="#f3ece0">REVISIONS 2 / 3</text>
        <rect x="186" width="150" height="38" rx="19" fill="none" stroke="#3b2f27" strokeWidth="1.5" /><text x="261" y="24" textAnchor="middle" className="cv-m" fill="#3b2f27">50 / 50 MILESTONES</text>
        <rect x="352" width="232" height="38" rx="19" fill="none" stroke="#3b2f27" strokeWidth="1.5" /><text x="468" y="24" textAnchor="middle" className="cv-m" fill="#3b2f27">USAGE RIGHTS AT DELIVERY</text>
      </g>
      <text x="140" y="304" className="cv-m" fill="#3b2f27" opacity=".6">SCOPE AGREED BEFORE ANY WORK STARTS</text>
    </svg>
  )
}

function Coach() {
  const pts = [[60, 240], [150, 214], [240, 222], [330, 170], [420, 182], [510, 120], [600, 132], [700, 70]]
  const line = pts.map((p) => p.join(',')).join(' ')
  return (
    <svg viewBox="0 0 800 320" role="img" aria-label="Coach Pro: a rising progress curve">
      <defs><linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdb98a" stopOpacity=".35" /><stop offset="1" stopColor="#cdb98a" stopOpacity="0" /></linearGradient></defs>
      <rect width="800" height="320" fill="#101716" />
      <g stroke="#f1ede3" opacity=".08">{[80, 140, 200, 260].map((y) => (<line key={y} x1="40" y1={y} x2="760" y2={y} />))}</g>
      <polygon points={`60,290 ${line} 700,290`} fill="url(#co)" />
      <polyline points={line} fill="none" stroke="#cdb98a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (<circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 8 : 4.5} fill="#101716" stroke="#cdb98a" strokeWidth="2.5" />))}
      <text x="60" y="52" className="cv-m" fill="#f1ede3" opacity=".7">AI COACHING PLATFORM · EDIGLOBE · JUL–SEP 2025</text>
      <text x="60" y="302" className="cv-m" fill="#f1ede3" opacity=".5">EMPATHIZE → DEFINE → IDEATE → PROTOTYPE → TEST</text>
    </svg>
  )
}

export const COVERS = {
  'Provenance': <Provenance />,
  'India Motorsport Navigator': <Circuit />,
  'Corner': <Corner />,
  'Trust, But Verify': <Verify />,
  'Comish': <Comish />,
  'Coach Pro': <Coach />,
}
