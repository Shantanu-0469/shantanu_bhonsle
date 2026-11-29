import { useState } from 'react'

const FED = [
  ['MMA India', 'IMMAF affiliated', 'Disputed history', 'amber', 'Disputed history doesn’t mean do-not-sign. It means know the history. The dispute is about lineage, not current legitimacy.'],
  ['AIMMAF', 'Central-govt registered', 'Fee overcharge on record', 'red', 'The fee overcharge is documented. Flagging it immediately lets fighters ask the right question before paying registration.'],
  ['MMA-SFI', 'AMMAA affiliated', 'Active court litigation', 'red', 'The federation may be legitimate, but the legal status of its exclusivity clauses is contested. Signing now is high-stakes.'],
]

export function CornerDemo() {
  const [path, setPath] = useState(null)
  return (
    <div className="demo">
      <div className="demo-tag">Try the decision · interactive recreation</div>
      <div className="offer">
        <span className="offer-badge">FIGHT OFFER</span>
        <strong>MMA-SFI National Championship</strong>
        <small>Mumbai · March 2026 · ₹50,000 winner prize pool · exclusive federation contract · sign by Friday</small>
        <div className="offer-btns">
          <button type="button" className={'d-red' + (path === 'sign' ? ' on' : '')} onClick={() => setPath('sign')}>Sign now</button>
          <button type="button" className={'d-line' + (path === 'check' ? ' on' : '')} onClick={() => setPath('check')}>Check the federation first →</button>
        </div>
      </div>
      {path === 'sign' && <p className="demo-note warn">You signed without looking. This federation is in active court litigation over its exclusivity clauses, and you’re now committed to it. This is the decision the whole project is about.</p>}
      {path === 'check' && (
        <div className="demo-flags">
          <p className="demo-note">Every federation gets weighed in like a fighter before a bout:</p>
          {FED.map(([a, b, c, k, why]) => (
            <div className={'v-flag ' + k} key={a}><div><strong>{a}</strong><small>{b}</small><p className="why"><b>WHY</b> {why}</p></div><em>{c}</em></div>
          ))}
        </div>
      )}
    </div>
  )
}

const STEPS = [
  ['List', 'Seller creates a listing and selects the item category. The category determines which guided capture sequence runs.'],
  ['Guided capture', 'Category-specific overlays enforce the required angles. The camera locks until each frame meets the quality threshold.'],
  ['AI pre-screen', 'The AI reviews the photo set before any human is involved and produces a confidence level.'],
  ['Tiered routing', 'High-confidence items are fast-passed. Uncertain or high-value items route to a human expert queue.'],
  ['Confidence report', 'Plain language over jargon, such as “we couldn’t confirm the serial number”. Status always pairs icon, text and color.'],
  ['Buyer views', 'The buyer sees what was actually checked, per item, before committing. The certificate is cryptographically linked to the specific photos and a unique ID, so screenshot-and-reuse fails by design.'],
  ['Dispute & appeal', 'A seller can contest an AI flag. This is one of the edge cases the system is designed to handle.'],
]

export function ProvenanceFlow() {
  const [i, setI] = useState(0)
  return (
    <div className="demo">
      <div className="demo-tag">End-to-end flow · click any step</div>
      <div className="steps" role="tablist">
        {STEPS.map(([s], k) => (
          <button key={s} type="button" role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setI(k)}>
            <span>{k + 1}</span>{s}
          </button>
        ))}
      </div>
      <div className="step-body" key={i}>
        <small>STEP {i + 1} OF {STEPS.length}</small>
        <p>{STEPS[i][1]}</p>
      </div>
    </div>
  )
}
