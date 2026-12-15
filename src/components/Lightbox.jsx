import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { img } from '../data.js'

export default function Lightbox({ images, start, close }) {
  const [i, setI] = useState(start)
  const ref = useRef(null)
  const step = (d) => setI((v) => (v + d + images.length) % images.length)

  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])

  return createPortal(
    <dialog ref={ref} className="lightbox" data-lenis-prevent onClose={close}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      onClick={(e) => e.target === ref.current && close()}>
      <img key={images[i]} src={img(images[i])} alt="" />
      <div className="lb-bar">
        <button onClick={() => step(-1)} aria-label="Previous image">←</button>
        <span>{i + 1} / {images.length}</span>
        <button onClick={() => step(1)} aria-label="Next image">→</button>
        <button onClick={close}>Close</button>
      </div>
    </dialog>,
    document.body,
  )
}
