import Reveal from './Reveal.jsx'
import Gallery from './Shot.jsx'
import { CornerDemo, ProvenanceFlow } from './Demos.jsx'
import Navigator from './Navigator.jsx'
import IndiaNow from './IndiaNow.jsx'
import MmaNow from './MmaNow.jsx'
import { useEffect, useState } from 'react'
import Report from './Report.jsx'
import Tower from './Tower.jsx'
import { COVERS } from './Covers.jsx'

export const WORK = [  {
    n: '01',
    title: 'India Motorsport Navigator',
    report: [["Research", "ok", "FMSCI, JK Tyre, MRF and 2026 reporting"], ["Prototype", "ok", "Path-finder, map, calculator"], ["User testing", "no", "Not yet run"], ["Shipped", "no", "Concept"]],
    sub: 'A 60-second path-finder for Indian racers, parents and coaches',
    meta: 'Concept · Web · Personalised 3-step flow · Real FMSCI, JK Tyre, MRF data',
    tags: ['Product design', 'Research', 'Information design', 'Honest UX'],
    quote: '“Of every 1000 children who start karting in India, roughly 3–5 reach national car racing.”',
    demo: <><Navigator /><IndiaNow /></>,
    sections: [
      ['The problem', <p>The road from a first kart to Formula 1 stretches from about ₹3L a year to ₹40Cr and beyond, across twelve stages and seven career paths. The people deciding are three different users, a racer planning their own career, a parent funding it, and a coach guiding it, and each needs a different answer to the same question: what do I do next, and what will it cost?</p>],
      ['How it works', <ul>
        <li><b>Who are you?</b> The first choice reshapes everything that follows, and each persona has its own color.</li>
        <li><b>Where are you now?</b> Six honest starting points, from “just exploring” to international racing, with the line “Be honest, no wrong answer.”</li>
        <li><b>A personal result,</b> not a generic roadmap: the number of steps ahead, the next cost, the timeline, one very next step, and one thing to do in the next 30 days with a real price on it.</li>
        <li><b>The full pathway map,</b> an 11-stage ladder with costs per year, the fork after Senior Max into a domestic and an international route, and the point where they merge again at Formula Regional. Tap any stage to open its requirements, the real Indian drivers who did it, and a reality check.</li>
        <li><b>The end of the flow:</b> a total cost calculator, a plain look at how racing actually gets funded, and an interactive Global Map: a metro-style map of 27 racing series worldwide, with a toggle between the full map and your own path.</li></ul>],
      ['Design decisions', <ul>
        <li><b>Honesty before hype.</b> The success odds sit on the result screen, not buried in a footnote.</li>
        <li><b>Costs are always visible,</b> because money, not talent, is where most careers stall.</li>
        <li><b>One concrete action.</b> “Book a Micro Max evaluation drive, ₹5,000–₹15,000” beats a ten-year roadmap.</li>
        <li><b>A reality check on every stage.</b> For example, of about 250 Senior Max drivers in India, fewer than 5 a year make a financially sustainable move to car racing. The page never sells the dream without the odds.</li>
        <li><b>Real sources.</b> Data from FMSCI, JK Tyre Motorsport and MRF, with a result state designed for each persona, stage and goal.</li></ul>],
    ],
  },
  {
    n: '02',
    demo: <ProvenanceFlow />,
    shots: [
      { src: '/images/prov-hero.png', alt: 'Provenance case study hero', caption: 'Case study hero' },
      { src: '/images/prov-solution.png', alt: 'Provenance verification flow', caption: 'The verification flow' },
      { src: '/images/prov-screens.png', alt: 'Provenance key screens', caption: 'Key screens' },
    ],
    title: 'Provenance',
    report: [["Research", "ok", "Market data, 3 competitors analysed"], ["Prototype", "ok", "6-screen interactive flow"], ["User testing", "no", "5 sessions planned"], ["Shipped", "no", "Concept"]],
    sub: 'Rebuilding trust in the secondhand economy',
    meta: 'Solo product designer · 4 weeks · Figma · Self-directed concept',
    tags: ['UX Research', 'Trust Design', 'Interaction Design', 'System Design'],
    quote: '“A badge isn’t proof, and a copied tag isn’t either.”',
    sections: [
      ['The problem', <p>Resale keeps growing, but counterfeit trust holds it back. Tools like Entrupy, StockX and Legit App detect fakes reasonably well, yet the proof of authenticity is often more fragile than the authentication itself: tags get counterfeited and certificates get copied. The design question became: how do you make the proof as hard to fake as the item?</p>],
      ['The solution', <ul>
        <li><b>Guided capture:</b> category-specific overlays; the camera unlocks the next shot only when the frame meets the quality threshold.</li>
        <li><b>Tiered review:</b> AI fast-passes high-confidence items; uncertain or high-value items go to a human expert.</li>
        <li><b>Non-transferable certificate:</b> linked to the specific photos and a unique ID, so screenshot-and-reuse fails by design.</li>
        <li><b>Seller reputation, redefined:</b> pass rate over the last 20 listings, shown apart from delivery stars.</li></ul>],
      ['What I’d do differently', <p>I first designed a single overall score, then realised it brought back the false-certainty problem I was designing away. Next: test guided capture against a plain upload control in 5 unmoderated sessions, and show the confidence report cold to 5 people to check nobody reads “high confidence” as “100% guaranteed.”</p>],
    ],
  },
  {
    n: '03',
    title: 'Coach Pro',
    report: [["Research", "ok", "Empathy mapping"], ["Prototype", "ok", "High-fidelity, desktop and mobile"], ["User testing", "ok", "Usability testing"], ["Shipped", "part", "Handed off as a prototype"]],
    sub: 'Teaching an AI coaching platform to feel personal',
    meta: 'UI/UX Design Intern · Ediglobe · Jul–Sep 2025 · Mentor: Mohammad Ibrahim · Figma',
    tags: ['Design Thinking', 'Desktop & mobile'],
    link: 'https://drive.google.com/file/d/1RtiEGt3quViahWBsIH42HIEvTBvLKZ60/view',
    quote: '“If someone notices the design before they finish the task, I’ve usually done something wrong.”',
    sections: [
      ['The challenge', <p>Turn an ambitious set of AI features, adaptive curriculum, 24/7 support and skill tracking, into an interface a first-time learner could navigate without a manual. Most online coaching tools feel like a course catalogue: static, generic, the same for everyone. Coach Pro was meant to do the opposite and feel like it was paying attention to you, on desktop and mobile, without drowning the learner in AI jargon.</p>],
      ['My role and constraints', <p>UI/UX designer for the end-to-end experience: applying Design Thinking to define user needs, wireframing the core features and building the visual system. The constraints were a desktop-first timeline, a small internal team, and the need to make “AI” feel supportive instead of clinical or overwhelming.</p>],
      ['Three flows, one emotional goal', <ul>
        <li><b>AI Learning Dashboard:</b> the hub where progress, goals and recommended sessions live together, so a learner knows what to do next without hunting for it.</li>
        <li><b>Guidance Center:</b> the always-on support flow. The aim was for 24/7 AI help to read like talking to a mentor, not a chatbot stapled to the side of the screen.</li>
        <li><b>Progress Analytics:</b> a visual language for goal-oriented coaching. Growth is abstract, so it had to feel countable and worth showing up for again tomorrow.</li></ul>],
      ['The outcome', <p>By the end, Coach Pro was a working high-fidelity prototype, covering onboarding, the dashboard and 24/7 support, that a first-time user could get through without me standing next to them explaining it. Skills used: Design Thinking, empathy mapping, ideation, usability testing, and Figma wireframing, prototyping and component libraries.</p>],
    ],
  },
  {
    n: '04',
    demo: <><CornerDemo /><MmaNow /></>,
    shots: [
      { src: '/images/corner-hero.png', alt: 'Corner case study title', caption: 'The fight-offer decision' },
      { src: '/images/corner-solution.png', alt: 'Corner federation fight card', caption: 'The federation fight card' },
    ],
    title: 'Corner',
    report: [["Research", "ok", "14 interviews and 2026 reporting"], ["Prototype", "ok", "Interactive decision demo"], ["User testing", "part", "Concept validated"], ["Shipped", "no", "Concept"]],
    sub: 'Helping Indian MMA fighters sign safe',
    meta: 'Solo designer · 14 weeks · 14 interviews',
    tags: ['UX Research', 'Interaction Design', 'India'],
    quote: '“You just got a fight offer. What do you do?”',
    sections: [
      ['The problem', <p>Fighters navigate five competing federations, active court disputes and a prize-money system with no enforcement mechanism. The offer arrives with a deadline, and “sign now” is the easy path.</p>],
      ['The solution', <><p>Corner weighs every federation in like a fighter before a bout, in the user’s own language: a STOPPAGE is legible to any fighter, a “caution badge” is not. Each flag explains itself:</p>
        <ul><li><b>MMA India:</b> disputed history. Know the history; it isn’t a do-not-sign.</li>
        <li><b>AIMMAF:</b> fee overcharge on record. Ask the right question before paying registration.</li>
        <li><b>MMA-SFI:</b> active court litigation. The hardest flag; signing now is high-stakes.</li></ul></>],
    ],
  },
  {
    n: '05',
    title: 'Trust, But Verify',
    report: [["Research", "ok", "2025 Stack Overflow survey"], ["Prototype", "part", "Concept screens"], ["User testing", "no", "Not yet run"], ["Shipped", "no", "Concept"]],
    sub: 'Redesigning the interface between developers and AI-generated code',
    meta: 'Final-year student concept · UX case study',
    tags: ['AI UX', 'Trust calibration', 'Developer tools', 'Research'],
    quote: '“Same pixels. Same gesture. Wildly different consequences.”',
    sections: [
      ['The problem', <p>AI coding tools present every suggestion through the same flat interface: renaming a variable and rewriting auth logic both end in one Tab press. Stack Overflow’s 2025 survey of 49,000 developers found 84% use or plan to use AI tools, but only 29% trust their accuracy, and 66% name “almost right” as their biggest frustration.</p>],
      ['Design principles', <ul>
        <li><b>Friction should scale with risk,</b> not apply uniformly. A confirmation on every suggestion just recreates alert fatigue.</li>
        <li><b>Show reasoning, not just output.</b> A one-line “why” does more for trust calibration than a paragraph nobody reads mid-flow.</li>
        <li><b>Trust artifacts should outlive the session.</b> Accepted medium- and high-tier suggestions carry a tag into the commit metadata, visible in next week’s PR review.</li></ul>],
      ['What I’d measure', <p>This is a concept, not a shipped product, so these are hypotheses rather than results: whether “almost-right” code reaching a PR drops, whether review time on AI-touched PRs goes down, and whether developers’ trust becomes better calibrated, not necessarily higher, just more accurate. The honest limitation is that risk classification is itself a hard problem.</p>],
    ],
  },
  {
    n: '06',
    title: 'Comish',
    report: [["Research", "part", "Design rationale"], ["Prototype", "ok", "End-to-end flow"], ["User testing", "no", "Not yet run"], ["Shipped", "no", "Concept"]],
    sub: 'A commission flow where artists and clients agree on scope before work starts',
    meta: 'Concept · end-to-end flow',
    tags: ['Marketplace', 'Flow design', 'Visual system'],
    quote: '“A late $70 sketch commission shouldn’t visually read as a fraud alert.”',
    sections: [
      ['The flow, and why', <ul>
        <li><b>Discover shows slots first:</b> “3 of 5 open” answers “can I even ask?” before a message gets sent.</li>
        <li><b>A structured brief, not a DM:</b> fixes reference-image chaos and scope ambiguity.</li>
        <li><b>The quote states revisions upfront,</b> and a persistent revision-counter chip keeps the agreed number visible for the life of the job.</li>
        <li><b>The workroom is its own space,</b> so references and checkpoints stay pinned instead of buried in chat.</li>
        <li><b>Licensing is explicit,</b> chosen at delivery, since usage rights cause disputes months later.</li></ul>],
      ['Visual decisions', <p>A coral accent that sits between alarming red and juvenile orange, a cream background for handmade warmth instead of clinical white, muted status colors with no saturated red or green, and soft 12 to 40px corner radii. Payments use 50/50 milestones, which protects against both an artist doing free work and a client paying a stranger in full upfront.</p>],
    ],
  },




]

const READ = { 'Provenance': '4 min', 'India Motorsport Navigator': '6 min · interactive', 'Coach Pro': '3 min', 'Corner': '3 min', 'Trust, But Verify': '3 min', 'Comish': '2 min' }

function Project({ w, alt }) {
  const [open, setOpen] = useState(w.title === 'India Motorsport Navigator')
  useEffect(() => {
    const f = (e) => { if (e.detail === w.n) setOpen(true) }
    window.addEventListener('open-project', f)
    return () => window.removeEventListener('open-project', f)
  }, [w.n])
  return (
    <Reveal className={'proj' + (alt ? ' alt' : '')}>
      <span id={'p' + w.n} className="anchor" />
      <div className="proj-copy">
        <span className="proj-n">{w.n} / 06</span>
        <h3>{w.title}</h3>
        <p className="proj-sub">{w.sub}</p>
        <Report rows={w.report} />
        <p className="proj-meta">{w.meta}</p>
        <div className="proj-actions">
          <button type="button" className="btn solid" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Open case study · ' + READ[w.title]}</button>
          {w.link && <a className="btn outline" href={w.link} target="_blank" rel="noopener noreferrer">Prototype ↗</a>}
        </div>
      </div>
      <div className="proj-cover">
        {COVERS[w.title]}
      </div>
      {open && (
        <div className="proj-more">
          {w.shots && <Gallery shots={w.shots} fallback={null} />}
          {w.quote && <p className="wk-quote">{w.quote}</p>}
          {w.demo}
          {w.sections.map(([label, body], i) => (
            <details key={label} open={i === 0}>
              <summary>{label}</summary>
              <div className="wk-body">{body}</div>
            </details>
          ))}
        </div>
      )}
    </Reveal>
  )
}

export default function Work() {
  return (
    <section id="work">
      <Reveal className="section-head">
        <div className="eyebrow">Six projects</div>
        <h2>Selected work</h2>
        <Tower />
      </Reveal>
      {WORK.map((w, i) => (<Project key={w.title} w={w} alt={i % 2 === 1} />))}
    </section>
  )
}
