import { useEffect, useState } from 'react'

/* Six sector bars in F1 timing colours: purple, green, yellow. Each fills as you reach a project. */
const NAMES = ['India Motorsport Navigator', 'Provenance', 'Coach Pro', 'Corner', 'Trust, But Verify', 'Comish']
const SECT = ['#b44ff0', '#2ecc71', '#f5c518', '#2ecc71', '#b44ff0', '#2ecc71']
export default function Capture() {
  const [p, setP] = useState({ fill: [0, 0, 0, 0, 0, 0], at: 0 })
  useEffect(() => {
    const calc = () => {
      const tops = ['#p01', '#p02', '#p03', '#p04', '#p05', '#p06'].map((s) => { const el = document.querySelector(s); return el ? el.getBoundingClientRect().top + window.scrollY : Infinity })
      const endEl = document.querySelector('#profile')
      const end = endEl ? endEl.getBoundingClientRect().top + window.scrollY : document.documentElement.scrollHeight
      const y = window.scrollY + window.innerHeight * 0.5
      const fill = tops.map((t, i) => { const nx = i < 5 ? tops[i + 1] : end; return Math.max(0, Math.min(1, (y - t) / (nx - t))) })
      const at = fill.filter((f) => f > 0).length
      setP({ fill, at })
      document.title = at > 0 ? NAMES[Math.min(5, at - 1)] + ' · Shantanu Bhonsle' : 'Shantanu Bhonsle · UI/UX Designer'
    }
    calc()
    window.addEventListener('scroll', calc, { passive: true })
    window.addEventListener('resize', calc)
    const t = setTimeout(calc, 1200)
    return () => { window.removeEventListener('scroll', calc); window.removeEventListener('resize', calc); clearTimeout(t) }
  }, [])
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(document.activeElement.tagName)) return
      const k = e.key.toLowerCase()
      if (k !== 'j' && k !== 'k') return
      const tops = ['#p01', '#p02', '#p03', '#p04', '#p05', '#p06'].map((x) => { const el = document.querySelector(x); return el ? el.getBoundingClientRect().top + window.scrollY : null }).filter((t) => t !== null)
      const cur = window.scrollY + 84
      const next = k === 'j' ? tops.find((t) => t > cur + 40) : [...tops].reverse().find((t) => t < cur - 40)
      if (next !== undefined) { e.preventDefault(); window.scrollTo({ top: next - 84, behavior: 'smooth' }) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="capture" aria-hidden="true">
      <div className="cap-bars">{p.fill.map((f, i) => (<u key={i}><i style={{ transform: 'scaleX(' + f + ')', background: SECT[i] }} /></u>))}</div>
      <span className="keyhint"><kbd>J</kbd><kbd>K</kbd> projects</span>
      {p.at > 0 && <span className="cap-label">SECTOR {Math.min(6, p.at)} / 6</span>}
    </div>
  )
}
