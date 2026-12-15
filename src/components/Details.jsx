import { useState } from 'react'
import { details, img } from '../data.js'
import { gsap, useGsap } from '../lib.jsx'
import Lightbox from './Lightbox.jsx'

/** Vertical scroll drives a horizontal strip (native swipe on phones) */
export default function Details() {
  const [open, setOpen] = useState(null)

  const ref = useGsap((root) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 801px)', () => {
      const track = root.querySelector('.track')
      const dist = () => track.scrollWidth - innerWidth
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } })
      gsap.utils.toArray('.detail img', root).forEach((im) => {
        gsap.fromTo(im, { xPercent: -6 }, { xPercent: 6, ease: 'none',
          scrollTrigger: { trigger: im.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    })
    return () => mm.revert()
  })

  return (
    <section id="details" className="details" ref={ref}>
      <header className="pad-x">
        <h2>In the <em>details</em></h2>
        <p>The joints, textures and corners you notice on the tenth visit.</p>
      </header>
      <div className="track">
        {details.map((d, i) => (
          <button className="detail" key={d.image} data-cursor="+" onClick={() => setOpen(i)}>
            <span className="frame"><img src={img(d.image)} alt={d.label} loading="lazy" /></span>
            <small>{String(i + 1).padStart(2, '0')} · {d.label}</small>
          </button>
        ))}
      </div>
      {open !== null && <Lightbox images={details.map((d) => d.image)} start={open} close={() => setOpen(null)} />}
    </section>
  )
}
