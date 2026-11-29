import { Board, Dot, Rows, Sources } from './LiveBoard.jsx'
import { ASOF, MMA_NEW, MMA_GOV, MMA_CLAIM, SRC_MMA } from '../data/live.js'

export default function MmaNow() {
  return (
    <Board title="MMA in India · right now" asof={ASOF} tabs={['What just happened', 'Who runs it', 'The growth claim', 'Sources']}>
      {[
        <div key="a"><p className="lb-lead">The last two years have been the biggest in Indian MMA, on the mat and on screen.</p><Rows rows={MMA_NEW} /></div>,
        <div key="b">
          <p className="lb-lead">The sport is growing faster than its rulebook. This is the problem Corner exists for.</p>
          <ol className="lb-rows">{MMA_GOV.map(([s, t, d]) => (<li key={t}><Dot s={s} /><time>{t}</time><p>{d}</p></li>))}</ol>
          <p className="lb-aside">The federation fight card above shows the situation when the design was made in March 2026. This board is the current picture.</p>
        </div>,
        <div key="c">
          <p className="lb-lead">“Fastest-growing sport.” Does the evidence hold up?</p>
          <blockquote className="lb-claim"><b>The claim</b>{MMA_CLAIM.claim}<span>{MMA_CLAIM.who}</span></blockquote>
          <ol className="lb-rows">{MMA_CLAIM.evidence.map(([s, t]) => (<li key={t}><Dot s={s} /><time>{s === 'ok' ? 'Evidence' : 'Gap'}</time><p>{t}</p></li>))}</ol>
        </div>,
        <Sources key="d" list={SRC_MMA} />,
      ]}
    </Board>
  )
}
