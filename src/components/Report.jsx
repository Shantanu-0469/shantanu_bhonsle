const S = {
  ok: ['✓', 'Verified'],
  part: ['◐', 'Partial'],
  no: ['○', 'Not yet'],
}
export default function Report({ rows }) {
  const ok = rows.filter((r) => r[1] === 'ok').length
  return (
    <div className="rp" role="group" aria-label="Evidence">
      <div className="rp-h"><small>Evidence</small><span>{ok} of {rows.length} verified</span></div>
      <ul>
        {rows.map(([label, st, detail]) => (
          <li key={label}>
            <span className="rp-l">{label}</span>
            <span className={'rp-s ' + st}><i>{S[st][0]}</i>{S[st][1]}</span>
            <span className="rp-d">{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
