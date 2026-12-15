import { useState } from 'react'
import { projects, img } from '../data.js'
import { gsap, reveals, useGsap, reduced } from '../lib.jsx'
import Lightbox from './Lightbox.jsx'

// repeating editorial rhythm: full width, three up, two up
const rhythm = [1, 3, 2]
const rows = (list) => {
  const out = []
  for (let i = 0, r = 0; i < list.length; r++) {
    const n = Math.min(rhythm[r % rhythm.length], list.length - i)
    out.push(list.slice(i, i + n).map((name, k) => [name, i + k])); i += n
  }
  return out
}

export default function Project({ slug, open, back }) {
  const [box, setBox] = useState(null)
  const p = projects.find((x) => x.slug === slug) || projects[0]
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  const ref = useGsap((root) => {
    gsap.from('.p-hero img', { scale: 1.2, duration: 1.8, ease: 'power3.out' })
    gsap.from('.p-hero h1', { y: 80, opacity: 0, duration: 1.2, delay: 0.25, ease: 'power4.out' })
    gsap.to('.p-hero img', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.p-hero', start: 'top top', end: 'bottom top', scrub: true } })
    reveals(root)
  }, [slug])

  return (
    <article className={`project paper ${reduced() ? '' : 'enter'}`} ref={ref} key={slug}>
      <button className="close" onClick={back} aria-label="Back to all residences">✕</button>
      <div className="p-hero">
        <img src={img(p.cover)} alt={p.name} />
        <div><p className="eyebrow">N° {p.no} · {p.type}</p><h1>{p.name}</h1></div>
      </div>
      <section className="pad p-intro">
        <p data-rise>{p.intro}</p>
        <dl data-rise="0.15">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <section className="p-gallery">
        {rows(p.gallery).map((row) => (
          <div className={`p-row n${row.length}`} key={row[0][1]}>
            {row.map(([name, i]) => (
              <button key={name} data-wipe data-cursor="+" onClick={() => setBox(i)} aria-label={`Enlarge image ${i + 1}`}>
                <img src={img(name)} alt={`${p.name}, view ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        ))}
      </section>
      <button className="next" data-cursor="Next" onClick={() => open(next.slug)}>
        <img src={img(next.cover)} alt="" loading="lazy" />
        <span className="eyebrow">Next residence</span><strong>{next.name}</strong>
      </button>
      {box !== null && <Lightbox images={p.gallery} start={box} close={() => setBox(null)} />}
    </article>
  )
}
