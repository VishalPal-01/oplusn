import { tour, img } from '../data.js'
import { gsap, ScrollTrigger, useGsap } from '../lib.jsx'
import { useState } from 'react'

/** Pinned, scroll-driven walk through the rooms */
export default function Tour({ go, book }) {
  const [index, setIndex] = useState(0)

  const ref = useGsap((root) => {
    const slides = gsap.utils.toArray('.slide', root)
    gsap.set(slides.slice(1), { autoAlpha: 0 })
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.6,
        onUpdate: (s) => setIndex(Math.round(s.progress * (slides.length - 1))),
      },
    })
    slides.forEach((s, i) => {
      tl.fromTo(s.querySelector('img'), { scale: 1.14 }, { scale: 1, duration: 1.4 }, i - (i ? 0.4 : 0))
      if (i) {
        tl.to(s, { autoAlpha: 1, duration: 0.4 }, i - 0.4)
        tl.fromTo(s.querySelectorAll('.line > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.35, stagger: 0.06, ease: 'power3.out' }, i - 0.15)
        tl.to(slides[i - 1].querySelector('.slide-title'), { autoAlpha: 0, x: slides[i - 1].classList.contains('right') ? 80 : -80, duration: 0.3 }, i - 0.4)
      }
    })
    tl.to('.tour-foot', { autoAlpha: 0, y: 30, duration: 0.5 }, 0.3)
  })

  return (
    <section className="tour" ref={ref} style={{ '--n': tour.length }}>
      <div className="tour-stick">
        {tour.map((r, i) => (
          <figure className={`slide ${r.side}`} key={r.image}>
            <img src={img(r.image)} alt={`${r.title.join(' ')}, ${r.meta}`} fetchPriority={i ? 'auto' : 'high'} />
            <figcaption className="slide-title">
              <h2>{r.title.map((l) => <span className="line" key={l}><span>{l}</span></span>)}</h2>
              <p>{r.meta}</p>
            </figcaption>
          </figure>
        ))}
        <div className="tour-foot">
          <p className="eyebrow">An interior design studio</p>
          <p className="lead">Walk through the rooms we have shaped.</p>
          <div className="row">
            <button className="btn light" onClick={() => go('residences')}>View the homes <span>→</span></button>
            <button className="u caps" onClick={book}>Book a consultation</button>
          </div>
        </div>
        <div className="count"><b>0{index + 1}</b><i style={{ '--p': (index + 1) / tour.length }} />0{tour.length}</div>
      </div>
    </section>
  )
}
