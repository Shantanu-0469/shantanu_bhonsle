import { useMemo, useState } from 'react'
import qrcode from 'qrcode-generator'

const LINKEDIN = 'https://www.linkedin.com/in/shantanu-bhonsle-a04b8832b'
const EMAIL = 'shantanubhonsle04@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard && navigator.clipboard.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2200) }).catch(() => {}) }
  const qr = useMemo(() => {
    const q = qrcode(0, 'M'); q.addData(LINKEDIN); q.make()
    const n = q.getModuleCount(); const r = []
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) r.push([x, y])
    return { n, r }
  }, [])
  return (
    <section className="finish" id="contact">
      <div className="chq-strip" aria-hidden="true" />
      <div className="finish-in">
        <div className="finish-copy">
          <small>🏁 Finish line</small>
          <h2 aria-label="Shantanu Bhonsle">Shantanu<br /><em>Bhonsle</em></h2>
          <p>UI/UX designer · Pune, India<br />Open to internships and full-time roles</p>
          <div className="cc-list">
            <span className="mailrow"><a href={'mailto:' + EMAIL + '?subject=Hello%20Shantanu'}>{EMAIL}</a><button type="button" className="copy" onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button></span>
            <a href="tel:+919699459208">+91 96994 59208</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">linkedin.com/in/shantanu-bhonsle</a>
            <button type="button" className="btn outline savepdf" onClick={() => window.print()}>Save as PDF · one-page résumé</button>
          </div>
        </div>
        <div className="cc-qr">
          <svg viewBox={`-2 -2 ${qr.n + 4} ${qr.n + 4}`} role="img" aria-label="QR code linking to Shantanu's LinkedIn profile" shapeRendering="crispEdges">
            <rect x="-2" y="-2" width={qr.n + 4} height={qr.n + 4} fill="#fff" />
            {qr.r.map(([x, y]) => (<rect key={x + '-' + y} x={x} y={y} width="1.02" height="1.02" fill="#14211a" />))}
          </svg>
          <small>Scan to connect</small>
        </div>
      </div>
    </section>
  )
}
