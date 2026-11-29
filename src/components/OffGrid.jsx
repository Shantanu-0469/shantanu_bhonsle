import { useEffect, useRef, useState } from 'react'

/* The starting grid: a field of identical dots. When the lights go out, five leave it. */
const FREE = [[7, 3, -1, -0.6], [31, 5, 1, -0.5], [18, 10, -0.7, 0.9], [35, 14, 1, 0.7], [11, 17, -1, 0.5]]

export function GridField({ go }) {
  const ref = useRef(null)
  const goRef = useRef(go)
  const t0 = useRef(null)
  const trails = useRef(FREE.map(() => []))
  useEffect(() => {
    goRef.current = go
    if (go && t0.current === null) t0.current = performance.now()
    if (!go) { t0.current = null; trails.current = FREE.map(() => []) }
  }, [go])
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const cols = 40
    let w = 0, h = 0, cell = 0, rows = 0, raf = 0, visible = true
    const size = () => {
      const p = c.parentElement
      w = p.clientWidth; h = p.clientHeight; cell = w / cols; rows = Math.ceil(h / cell)
      c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const free = new Set(FREE.map(([a, b]) => a + ',' + b))
      for (let r = 0; r < rows; r++) {
        for (let q = 0; q < cols; q++) {
          if (free.has(q + ',' + r)) continue
          const a = 0.1 + 0.07 * Math.sin(t * 0.0009 + q * 0.33 + r * 0.27)
          ctx.fillStyle = 'rgba(35,74,56,' + a.toFixed(3) + ')'
          ctx.beginPath(); ctx.arc(q * cell + cell / 2, r * cell + cell / 2, Math.max(1.6, cell * 0.075), 0, 6.283); ctx.fill()
        }
      }
      const now = performance.now()
      FREE.forEach(([q, r, dx, dy], i) => {
        const bx = q * cell + cell / 2, by = r * cell + cell / 2
        const el = reduce ? 1e5 : goRef.current && t0.current !== null ? now - t0.current - i * 300 : -1
        const k = Math.min(1, Math.max(0, el / 3600))
        const e = 1 - Math.pow(1 - k, 3)
        const x = bx + e * (dx * 150 + 46 * Math.sin(t * 0.00055 * (1 + i * 0.13) + i))
        const y = by + e * (dy * 120 + 34 * Math.cos(t * 0.00048 * (1 + i * 0.11) + i * 2))
        ctx.strokeStyle = 'rgba(35,74,56,0.28)'; ctx.lineWidth = 1; ctx.setLineDash([2, 3])
        ctx.beginPath(); ctx.arc(bx, by, cell * 0.2, 0, 6.283); ctx.stroke(); ctx.setLineDash([])
        const tr = trails.current[i]
        if (!reduce && k > 0) { tr.push([x, y]); if (tr.length > 70) tr.shift() }
        for (let s = 1; s < tr.length; s++) {
          ctx.strokeStyle = 'rgba(232,121,92,' + (0.38 * s / tr.length).toFixed(3) + ')'; ctx.lineWidth = 1.4
          ctx.beginPath(); ctx.moveTo(tr[s - 1][0], tr[s - 1][1]); ctx.lineTo(tr[s][0], tr[s][1]); ctx.stroke()
        }
        ctx.fillStyle = k > 0 || reduce ? '#e8795c' : 'rgba(35,74,56,0.2)'
        ctx.beginPath(); ctx.arc(x, y, k > 0 || reduce ? Math.max(3.2, cell * 0.12) : Math.max(1.6, cell * 0.075), 0, 6.283); ctx.fill()
      })
    }
    const loop = (t) => { if (visible) draw(t); raf = requestAnimationFrame(loop) }
    size(); draw(reduce ? 1e5 : 0)
    if (!reduce) raf = requestAnimationFrame(loop)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(c)
    const ro = new ResizeObserver(() => { size(); if (reduce) draw(1e5) })
    ro.observe(c.parentElement)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect() }
  }, [])
  return <canvas ref={ref} className="gridfield" aria-hidden="true" />
}

/* The racing line: one line down the margin, drawn as you scroll, ending at a chequered flag. */
const wob = (y) => 88 + Math.sin(y / 230) * 20 + Math.sin(y / 83) * 6
export function FreeLine() {
  const path = useRef(null)
  const dot = useRef(null)
  const [geo, setGeo] = useState({ h: 0, d: '', nodes: [], end: null })
  useEffect(() => {
    const build = () => {
      const last = document.querySelector('#contact')
      const H = last ? Math.round(last.getBoundingClientRect().bottom + window.scrollY) : document.body.offsetHeight
      const pts = []
      for (let y = 0; y <= H; y += 30) pts.push([wob(y), y])
      const nodes = ['#p01', '#p02', '#p03', '#p04', '#p05', '#p06', '#profile'].map((s) => {
        const el = document.querySelector(s); if (!el) return null
        const y = el.getBoundingClientRect().top + window.scrollY + 10
        return [wob(y), y]
      }).filter(Boolean)
      const ce = document.querySelector('#contact')
      const ey = ce ? ce.getBoundingClientRect().top + window.scrollY + 30 : H - 40
      setGeo({ h: H, d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1]).join(' L'), nodes, end: [wob(ey), ey] })
    }
    build()
    const t = setTimeout(build, 1500)
    const ro = new ResizeObserver(build); ro.observe(document.body)
    return () => { clearTimeout(t); ro.disconnect() }
  }, [])
  useEffect(() => {
    const p = path.current
    if (!p || !geo.d) return
    const L = p.getTotalLength()
    p.style.strokeDasharray = L
    const upd = () => {
      const prog = Math.min(1, (window.scrollY + window.innerHeight * 0.55) / geo.h)
      p.style.strokeDashoffset = L * (1 - prog)
      const pt = p.getPointAtLength(L * prog)
      dot.current.setAttribute('cx', pt.x); dot.current.setAttribute('cy', pt.y)
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    return () => window.removeEventListener('scroll', upd)
  }, [geo])
  return (
    <div className="freeline-wrap" aria-hidden="true">
    <svg className="freeline" width="140" height={geo.h} viewBox={'0 0 140 ' + geo.h}>
      <defs><pattern id="chq" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#14211a" /><rect x="4" y="4" width="4" height="4" fill="#14211a" /><rect x="4" width="4" height="4" fill="#f1ede3" /><rect y="4" width="4" height="4" fill="#f1ede3" /></pattern></defs>
      <path d={geo.d} fill="none" stroke="rgba(35,74,56,.14)" strokeWidth="1.2" />
      <path ref={path} d={geo.d} fill="none" stroke="#234a38" strokeWidth="1.6" strokeLinecap="round" />
      {geo.nodes.map(([x, y], i) => (<circle key={i} cx={x} cy={y} r="5" fill="#f1ede3" stroke="#234a38" strokeWidth="1.4" />))}
      {geo.end && <rect x={geo.end[0] - 16} y={geo.end[1] - 11} width="32" height="22" fill="url(#chq)" stroke="#14211a" strokeWidth="1.2" />}
      <circle ref={dot} r="6" fill="#234a38" stroke="#f1ede3" strokeWidth="2" />
    </svg>
    </div>
  )
}
