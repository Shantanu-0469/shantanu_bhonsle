import { useRef } from 'react'
import { useInView } from './Fx.jsx'

const HIT = new Set([137, 402, 611, 755, 903])

export default function Odds() {
  const ref = useRef(null)
  const inV = useInView(ref)
  return (
    <section className="numbers odds" id="numbers" aria-label="The odds in Indian karting">
      <div className="odds-grid">
        <figure ref={ref} className={'nm-field' + (inV ? ' in' : '')}>
          <svg viewBox="0 0 360 225" role="img" aria-label="A starting grid of 1000 dots, 5 highlighted">
            {Array.from({ length: 1000 }, (_, i) => (
              <circle key={i} className={HIT.has(i) ? 'd hit' : 'd'} style={{ '--r': Math.floor(i / 40) }} cx={(i % 40) * 9 + 5} cy={Math.floor(i / 40) * 9 + 5} r="2.4" />
            ))}
          </svg>
        </figure>
        <div className="odds-copy">
          <b>3–5</b>
          <p>of every 1,000 children who start karting in India reach national car racing.</p>
          <div className="odds-ladder" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => (<i key={i} style={{ '--h': 14 + i * 7 + '%', '--i': i }} />))}</div>
          <small>12 stages · ₹3L a year to ₹40Cr</small>
        </div>
      </div>
    </section>
  )
}
