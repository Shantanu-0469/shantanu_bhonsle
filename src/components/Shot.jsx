import { useEffect, useState } from 'react'

function Shot({ src, alt, caption }) {
  const [ok, setOk] = useState(true)
  const [open, setOpen] = useState(false)
  if (!ok) return null
  return (
    <>
      <figure className="shot">
        <button type="button" onClick={() => setOpen(true)} aria-label={'Enlarge: ' + alt}>
          <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
        </button>
        <figcaption>{caption}</figcaption>
      </figure>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <img src={src} alt={alt} />
          <span>Close ✕</span>
        </div>
      )}
    </>
  )
}

export default function Gallery({ shots, fallback }) {
  const [has, setHas] = useState(false)
  useEffect(() => {
    const i = new Image()
    i.onload = () => setHas(true)
    i.src = shots[0].src
  }, [])
  if (!has) return fallback ? <div className="wk-visual">{fallback}</div> : null
  return <div className="wk-shots">{shots.map((s) => <Shot key={s.src} {...s} />)}</div>
}
