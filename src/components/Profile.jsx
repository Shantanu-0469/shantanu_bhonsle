import Reveal from './Reveal.jsx'

const CHAIN = [
  ['2024', 'Diploma, Electronics & Telecommunication', 'Raisoni Institute of Technology, Nagpur'],
  ['2024 – 2027', 'B.Tech, Electronics Engineering', 'MIT Academy of Engineering, Pune'],
  ['Jul – Sep 2025', 'UI/UX Design Intern', 'Ediglobe · Mentor: Mohammad Ibrahim'],
  ['2025 – 2026', 'Six design projects', 'Authentication, safety, AI, motorsport, marketplaces'],
  ['Now', 'Open to internships and full-time roles', 'Pune, India'],
]

/* Skills as a tyre strategy: how fast, how long, how much is still being built. */
const TYRES = [
  ['SOFT', '#ff6b75', 'Sharpest, used every day', ['UX research & interviews', 'Interaction design', 'Prototyping in Figma']],
  ['MEDIUM', '#f5c518', 'Solid and reliable', ['Information architecture', 'Usability testing']],
  ['HARD', '#f4f4f6', 'Still building, built to last', ['Design systems', 'Front-end (React)']],
]

function Tyre({ color }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#17181c" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#2c2d33" strokeWidth="6" strokeDasharray="3 3.4" />
      <circle cx="50" cy="50" r="33" fill="none" stroke={color} strokeWidth="5" />
      <circle cx="50" cy="50" r="21" fill="#d9d9de" />
      <circle cx="50" cy="50" r="21" fill="none" stroke="#9a9aa3" strokeWidth="1.2" strokeDasharray="1 4" />
      <circle cx="50" cy="50" r="5" fill="#5b5b64" />
    </svg>
  )
}

export default function Profile() {
  return (
    <section id="profile" className="profile">
      <Reveal className="section-head"><div className="eyebrow">Background</div><h2>Profile</h2></Reveal>
      <div className="pf-grid">
        <Reveal as="div" className="pf-chain">
          <ol>
            {CHAIN.map(([when, what, where], i) => (
              <li key={when} className={i === CHAIN.length - 1 ? 'now' : ''}>
                <i className="node">{i === CHAIN.length - 1 ? '' : '✓'}</i>
                <time>{when}</time>
                <b>{what}</b>
                <span>{where}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="pf-caps">
          <small>Tyre strategy</small>
          <ul className="tyres">
            {TYRES.map(([name, color, note, skills]) => (
              <li key={name}>
                <Tyre color={color} />
                <div><b style={{ '--c': color }}>{name}</b><em>{note}</em><span>{skills.join(' · ')}</span></div>
              </li>
            ))}
          </ul>
          <small className="pf-off">Off Figma</small>
          <p>Formula 1 · MMA · Cricket · Cycling</p>
        </Reveal>
      </div>
    </section>
  )
}
