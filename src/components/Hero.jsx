import { useEffect, useState } from 'react'
import { GridField } from './OffGrid.jsx'

const RESUME = '/Shantanu_Bhonsle_Resume.pdf'
function useResume() {
  const [ok, setOk] = useState(false)
  useEffect(() => { fetch(RESUME, { method: 'HEAD' }).then((r) => setOk(r.ok && /pdf/i.test(r.headers.get('content-type') || ''))).catch(() => setOk(false)) }, [])
  return ok
}

/* Five red lights, one after another, then lights out. */
function useStart() {
  const [lit, setLit] = useState(0)
  const [go, setGo] = useState(false)
  const [run, setRun] = useState(0)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setLit(0); setGo(true); return }
    setLit(0); setGo(false)
    const ts = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 500 + n * 620))
    ts.push(setTimeout(() => { setLit(0); setGo(true) }, 500 + 5 * 620 + 1100))
    return () => ts.forEach(clearTimeout)
  }, [run])
  return { lit, go, replay: () => setRun((r) => r + 1) }
}

export default function Hero() {
  const resume = useResume()
  const { lit, go, replay } = useStart()
  return (
    <header className="hero hx hv-wrap" id="hero">
      <GridField go={go} />
      <div className="hv-copy">
        <p className="who fx1">UI/UX designer · Pune, India</p>
        <h1 className="fx2" aria-label="Shantanu Bhonsle">Shantanu<br /><em>Bhonsle</em></h1>
        <ul className="vchips fx3">
          <li><i>✓</i>B.Tech · MIT AOE · 2024–27</li>
          <li><i>✓</i>UI/UX Intern · Ediglobe · 2025</li>
          <li><i>✓</i>6 projects</li>
          <li className="avail"><i />Open to internships and full-time roles</li>
        </ul>
        <div className="cta-row fx4">
          <a className="btn solid" href="#work">View work</a>
          {resume && <a className="btn outline" href={RESUME} target="_blank" rel="noopener noreferrer">Résumé</a>}
          <a className="btn outline" href="mailto:shantanubhonsle04@gmail.com">Email</a>
          <a className="btn outline" href="https://www.linkedin.com/in/shantanu-bhonsle-a04b8832b" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="gantry fx3">
        <div className="gantry-bar" role="img" aria-label="Start lights">
          {[1, 2, 3, 4, 5].map((n) => (<span key={n} className={n <= lit ? 'on' : ''}><i /><i /></span>))}
        </div>
        <button type="button" className="gantry-replay" onClick={replay} aria-label="Replay the start">↻ Replay the start</button>
      </div>
    </header>
  )
}
