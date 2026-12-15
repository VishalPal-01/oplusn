import { useRef, useState } from 'react'
import { services, upcoming, img } from '../data.js'
import { gsap, reveals, useGsap } from '../lib.jsx'

export default function Services() {
  const [active, setActive] = useState(null)
  const float = useRef(null)
  const ref = useGsap(reveals)

  const move = (e) => gsap.to(float.current, { x: e.clientX, y: e.clientY, duration: 0.7, ease: 'power3.out' })

  return (
    <div ref={ref} className="paper">
      <section id="services" className="pad services">
        <div>
          <p className="eyebrow" data-rise>What we do</p>
          <h2 data-rise>Everything,<br /><em>under one roof.</em></h2>
          <div className="services-img" data-wipe><img src={img('detail_cane')} alt="Terracotta armchair beside a stone side table" loading="lazy" /></div>
        </div>
        <ul onPointerMove={move} onPointerLeave={() => setActive(null)}>
          {services.map(([t, d, image], i) => (
            <li key={t} data-rise={i * 0.08} onPointerEnter={() => setActive(i)} className={active === i ? 'on' : ''}>
              <span>0{i + 1}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
              <img className="thumb" src={img(image)} alt="" loading="lazy" />
            </li>
          ))}
        </ul>
        <div ref={float} className={`float ${active !== null ? 'on' : ''}`} aria-hidden="true">
          {services.map(([t, , image], i) => <img key={t} src={img(image)} alt="" className={active === i ? 'on' : ''} />)}
        </div>
      </section>

      <section className="pad upcoming">
        <p className="eyebrow" data-rise>On the drawing board</p>
        <h2 data-rise>Upcoming <em>residences</em></h2>
        <div className="up-grid">
          {upcoming.map((u, i) => (
            <figure key={u.name} data-rise={i * 0.12}>
              <div className="up-img"><img src={img(u.image)} alt={u.name} loading="lazy" /><span>{u.meta}</span></div>
              <figcaption>{u.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  )
}
