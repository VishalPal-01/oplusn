import { projects, img } from '../data.js'
import { gsap, reveals, useGsap } from '../lib.jsx'

export default function Residences({ open }) {
  const ref = useGsap((root) => {
    gsap.utils.toArray('.res', root).forEach((card) => {
      gsap.fromTo(card.querySelector('img'), { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: card, scrub: true } })
    })
    reveals(root)
  })

  return (
    <section id="residences" className="residences" ref={ref}>
      <header className="pad-x"><p className="eyebrow">Selected work</p><h2 data-rise>Residences we have <em>lit.</em></h2></header>
      {projects.map((p) => (
        <a className="res" key={p.slug} href={`#/work/${p.slug}`} data-cursor="View" onClick={(e) => { e.preventDefault(); open(p.slug) }}>
          <img src={img(p.cover)} alt={p.name} loading="lazy" />
          <div className="res-info">
            <div data-rise>
              <p className="eyebrow">N° {p.no} · {p.type}</p>
              <h3>{p.name}</h3>
            </div>
            <div className="res-side" data-rise="0.15"><p>{p.blurb}</p><span className="caps u-on">View the home →</span></div>
          </div>
        </a>
      ))}
    </section>
  )
}
