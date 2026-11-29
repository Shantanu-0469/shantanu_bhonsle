import { useEffect, useState } from 'react'
import Pathway from './Pathway.jsx'

/* Every outcome below is taken from the Figma design: 4 goals x 6 starting stages,
   with the persona changing only the chip and the headline wording. */
const C = { c: '#4cc9f0', o: '#f4a261', r: '#e63946', p: '#9b5de5' }
const PERSONAS = [
  ['The racer', 'Planning my own career', '🏎️', 'racer', 'racer', (n) => `You’ve got ${n} step${n > 1 ? 's' : ''} ahead.`],
  ['A parent', 'Supporting my child', '👨‍👩‍👧', 'parent', 'parent', (n) => `${n} milestone${n > 1 ? 's' : ''} to plan for.`],
  ['A coach', 'Guiding a driver', '🏆', 'coach', 'coach', (n) => `${n} stage${n > 1 ? 's' : ''} in this driver’s path.`],
]
const STAGES = [
  ['Just exploring', 'Haven’t raced yet', '🔍'],
  ['Cadet karting', 'Micro/Mini Max · Age 7–13', '🟦'],
  ['Junior/Senior Max', 'Racing nationally', '🟩'],
  ['Moving to cars', 'Ready for first car race', '🟧'],
  ['National car racing', 'JK Tyre / LGB F4', '🟥'],
  ['International racing', 'F4, Formula Regional or higher', '🌍'],
]
const GOALS = [
  ['Formula 1', 'All the way to the top', '🏁', 'Goal: Formula 1', 'The road to Formula 1 is long — and it starts right here.', '🏎️'],
  ['Professional racing', 'F2, WEC, IndyCar — any top series', '🏆', 'Goal: Pro Racing', 'A professional racing career is genuinely within reach.', '🏎️'],
  ['National champion', 'Win in India — genuinely meaningful', '🇮🇳', 'Goal: National Title', 'National champion. A meaningful, achievable goal.', '🏆'],
  ['Career in motorsport', 'Engineering, media, coaching...', '🌟', 'Goal: Motorsport Career', 'Motorsport is bigger than just driving.', '🌟'],
]
const STEP = [
  ['₹3–6 Lakh', 'Micro Max', 'Age 7–11 · ₹3L–₹6L/yr · 1–3 years', 'Find an FMSCI-registered karting academy. Book a Micro Max evaluation drive — ₹5,000–₹15,000.', 'Of every 1000 children who start karting in India, roughly 3–5 reach national car racing.'],
  ['₹5–10 Lakh', 'Mini Max', 'Age 10–13 · ₹5L–₹10L/yr · 1–2 years', 'Focus on top-5 results nationally. Research Junior Max teams — transition needs 6 months of prep.', 'The jump to Junior karting eliminates ~60% of drivers. National results now matter enormously.'],
  ['₹12–25 Lakh', 'Senior Max', 'Age 15+ · ₹12L–₹25L/yr · 1–2 years', 'Your goal this year: national championship podium. That result gets serious team attention.', 'Fewer than 20 drivers per year transition from Indian karting to car racing with proper backing.'],
  ['₹15–40 Lakh', 'LGB Formula 4', 'Age 15+ · ₹15L–₹35L/yr · 1–2 years', 'Contact JK Tyre Motorsport directly. Compile your data package. Get FMSCI Class C license started.', '~5 Indian drivers per year make a serious move to car racing. Budget + results must both align.'],
  ['₹60–120 Lakh', 'MRF Formula 2000', 'Age 16+ · ₹60L–₹1.2Cr/yr · 1–2 years', 'Approach MRF Formula 2000 team managers. Compile lap times, race results, video footage.', 'Three Indian drivers have bridged from national racing to international formula in the last decade.'],
  ['₹3–6 Crore', 'Formula Regional', 'Age 15–22 · ₹1.5Cr–₹3.0Cr/yr · 1–2 years', 'Contact Prema, ART, or Hitech GP with your results. You need a strong Formula Regional result.', 'You’re at the level where F1 becomes a real — though still very difficult — possibility.'],
]
// RES[goal][stage] = [steps, timeline, path start label, path end label, dots]
const RES = [
  [[9, '15–20 yrs', 'Micro Max', 'Formula 1', 'c1 c.56 c.61 c.67 r.72 p.78 r.83 r.89 r.94'], [8, '13–18 yrs', 'Mini Max', 'Formula 1', 'c1 c.56 c.63 r.69 p.75 r.81 r.88 r.94'], [6, '8–13 yrs', 'Senior Max', 'Formula 1', 'c1 r.58 p.67 r.75 r.83 r.92'], [7, '6–11 yrs', 'LGB Formula 4', 'Formula 1', 'o1 o.57 r.64 p.71 r.79 r.86 r.93'], [5, '4–8 yrs', 'MRF Formula 2000', 'Formula 1', 'r1 p.6 r.7 r.8 r.9'], [4, '2–5 yrs', 'Formula Regional', 'Formula 1', 'p1 r.63 r.75 r.88']],
  [[7, '10–15 yrs', 'Micro Max', 'MRF Formula 2000', 'c1 c.57 c.64 c.71 o.79 o.86 r.93'], [6, '8–13 yrs', 'Mini Max', 'MRF Formula 2000', 'c1 c.58 c.67 o.75 o.83 r.92'], [5, '5–9 yrs', 'Senior Max', 'Formula Regional', 'c1 o.6 o.7 r.8 p.9'], [4, '4–7 yrs', 'LGB Formula 4', 'Formula Regional', 'o1 o.63 r.75 p.88'], [3, '2–5 yrs', 'MRF Formula 2000', 'FIA F3', 'r1 p.67 r.83'], [2, '1–3 yrs', 'FIA F3', 'Formula 2', 'r1 r.75']],
  [[5, '4–6 yrs', 'Micro Max', 'LGB Formula 4', 'c1 c.6 c.7 c.8 o.9'], [4, '3–5 yrs', 'Mini Max', 'LGB Formula 4', 'c1 c.63 c.75 o.88'], [3, '2–3 yrs', 'Senior Max', 'F4 Indian Championship', 'c1 o.67 o.83'], [2, '1–2 yrs', 'LGB Formula 4', 'F4 Indian Championship', 'o1 o.75'], [1, 'You’re here', 'MRF Formula 2000', 'MRF Formula 2000', 'r1'], [1, 'N/A', 'FIA F3', 'FIA F3', 'r1']],
  [[3, '2–3 yrs', 'Micro Max', 'Junior Max', 'c1 c.67 c.83'], [3, '2–3 yrs', 'Mini Max', 'Senior Max', 'c1 c.67 c.83'], [2, '1–2 yrs', 'Senior Max', 'LGB Formula 4', 'c1 o.75'], [2, '1 yr', 'LGB Formula 4', 'F4 Indian Championship', 'o1 o.75'], [1, '6 mo', 'MRF Formula 2000', 'MRF Formula 2000', 'r1'], [1, '1 yr', 'Formula Regional', 'Formula Regional', 'p1']],
]
const dots = (s) => s.split(' ').map((d) => [C[d[0]], parseFloat(d.slice(1))])

export function outcome(persona, stage, goal) {
  const [n, time, from, to, d] = RES[goal][stage]
  const st = STEP[stage], g = GOALS[goal], p = PERSONAS[persona]
  return { chip: [p[2], p[4]], goal: g[3], title: p[5](n), sub: g[4], cost: st[0], time, n, next: st[1], icon: g[5], meta: st[2], act: st[3], from, to, dots: dots(d), ctx: st[4], who: p[3] }
}

function Head({ step, onBack, onHome }) {
  return (
    <div className="nv-head">
      <button type="button" className="nv-link" onClick={onBack}>← {step === 1 ? 'Home' : 'Back'}</button>
      <span className="nv-dots">{[1, 2, 3].map((k) => (<i key={k} className={k === step ? 'on' : k < step ? 'done' : ''} />))}</span>
      <small>{step} of 3</small>
    </div>
  )
}

export default function Navigator() {
  const [step, setStep] = useState(0)
  const [who, setWho] = useState(null)
  const [stage, setStage] = useState(null)
  const [goal, setGoal] = useState(null)
  const [full, setFull] = useState(false)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (step !== 0) return
    const id = setInterval(() => setTick((t) => (t + 1) % 10), 520)
    return () => clearInterval(id)
  }, [step])
  const lit = tick <= 5 ? tick : tick <= 7 ? 5 : 0
  const reset = () => { setStep(0); setWho(null); setStage(null); setGoal(null); setFull(false) }
  const retake = () => { setStep(1); setWho(null); setStage(null); setGoal(null); setFull(false) }
  const o = step === 4 ? outcome(who, stage, goal) : null

  return (
    <div className="demo nv">
      <div className="demo-tag">India Motorsport Navigator · every choice leads to its own outcome from the design</div>
      <div className={'nv-screen' + (step === 4 && full ? ' wide' : '')}>
        <div className="nv-top">
          <span className="nv-dot" /> INDIA MOTORSPORT NAVIGATOR
          {step > 0 && <button type="button" className="nv-link r" onClick={step === 4 ? retake : reset}>{step === 4 ? 'Retake →' : 'Home'}</button>}
        </div>

        {step === 0 && (
          <div className="nv-hero">
            <div className="nv-lights" aria-hidden="true">{[0, 1, 2, 3, 4].map((k) => (<i key={k} className={k < lit ? 'on' : ''} />))}</div>
            <span className="nv-pill">🇮🇳 FOR INDIAN RACERS</span>
            <h4>Where does your <em>racing journey</em> go?</h4>
            <p>Tell us where you are. We’ll show you exactly where to go next.</p>
            <button type="button" className="nv-cta" onClick={() => setStep(1)}>Find my path — 60 seconds ✦</button>
            <small>• 12 stages mapped &nbsp; • ₹3L→₹40Cr range &nbsp; • 7 career paths</small>
          </div>
        )}

        {step === 1 && (
          <div className="nv-q">
            <Head step={1} onBack={reset} />
            <small className="nv-step">STEP 1</small><h4>Who are you?</h4><p>This shapes everything we show you.</p>
            {PERSONAS.map(([t, s, e, k], i) => (
              <button type="button" key={k} className={'nv-opt ' + k + (who === i ? ' on' : '')} onClick={() => setWho(i)}>
                <span className="nv-ico">{e}</span><span><b>{t}</b><small>{s}</small></span><i>{who === i ? '✓' : ''}</i>
              </button>
            ))}
            <button type="button" className="nv-cta" disabled={who === null} onClick={() => setStep(2)}>Continue →</button>
          </div>
        )}

        {step === 2 && (
          <div className="nv-q">
            <Head step={2} onBack={() => setStep(1)} />
            <small className="nv-step">STEP 2</small><h4>Where are you now?</h4><p>Be honest — no wrong answer.</p>
            {STAGES.map(([t, s, e], i) => (
              <button type="button" key={t} className={'nv-opt ' + PERSONAS[who][3] + (stage === i ? ' on' : '')} onClick={() => setStage(i)}>
                <span className="nv-ico">{e}</span><span><b>{t}</b><small>{s}</small></span><i>{stage === i ? '✓' : ''}</i>
              </button>
            ))}
            <button type="button" className="nv-cta" disabled={stage === null} onClick={() => setStep(3)}>Continue →</button>
          </div>
        )}

        {step === 3 && (
          <div className="nv-q">
            <Head step={3} onBack={() => setStep(2)} />
            <small className="nv-step">STEP 3</small><h4>What’s the real dream?</h4><p>We’ll build your path around this.</p>
            {GOALS.map(([t, s, e], i) => (
              <button type="button" key={t} className={'nv-opt ' + PERSONAS[who][3] + (goal === i ? ' on' : '')} onClick={() => setGoal(i)}>
                <span className="nv-ico">{e}</span><span><b>{t}</b><small>{s}</small></span><i>{goal === i ? '✓' : ''}</i>
              </button>
            ))}
            <button type="button" className="nv-cta" disabled={goal === null} onClick={() => setStep(4)}>Show my path ✦</button>
          </div>
        )}

        {step === 4 && (
          <div className="nv-res" key={who + '-' + stage + '-' + goal}>
            <div className="nv-chips"><span className={'nv-who ' + o.who}>{o.chip[0]} {o.chip[1]}</span><span className="nv-goal">{o.goal}</span></div>
            <h4>{o.title}</h4>
            <p>{o.sub}</p>
            <div className="nv-stats">
              <div><small>NEXT COST</small><b>{o.cost}</b><span>per year</span></div>
              <div><small>TIMELINE</small><b>{o.time}</b><span>to goal</span></div>
              <div><small>STAGES</small><b>{o.n}</b><span>in your path</span></div>
            </div>
            <p className="nv-est">Costs and timelines are estimates from the design, not published price lists. Stage names were updated to current series on 23 Nov 2026.</p>
            <div className="nv-next"><small>YOUR VERY NEXT STEP</small><div><span className="nv-ico">{o.icon}</span><span><b>{o.next}</b><em>{o.meta}</em></span></div></div>
            <div className="nv-box"><small>DO THIS IN THE NEXT 30 DAYS</small><p>{o.act}</p></div>
            <div className="nv-path"><small>YOUR PATH STAGES</small><div>{o.dots.map(([c, op], i) => (<i key={i} style={{ background: c, opacity: op }} />))}</div><span><em>{o.from}</em><em>{o.to}</em></span></div>
            <div className="nv-box dim"><small>HONEST CONTEXT</small><p>{o.ctx}</p></div>
            <button type="button" className="nv-cta" onClick={() => setFull(!full)}>{full ? 'Hide the full journey ↑' : 'Explore my full journey →'}</button>
            <button type="button" className="nv-ghost" onClick={retake}>Change my answers</button>
            {full && <Pathway route={{ next: o.next, end: o.to }} />}
          </div>
        )}
      </div>
    </div>
  )
}
