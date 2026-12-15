import { brand, img } from '../data.js'
import { gsap, useGsap, Wordmark } from '../lib.jsx'

export default function Footer({ book }) {
  const ref = useGsap((root) => {
    gsap.fromTo('.foot-bg', { opacity: 0.04, scale: 1.15 }, { opacity: 0.3, scale: 1,
      scrollTrigger: { trigger: root, start: 'top 80%', end: 'bottom bottom', scrub: true } })
    gsap.from('.foot h2 .line > span', { yPercent: 110, stagger: 0.12, duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: root, start: 'top 55%' } })
  })
  const tel = brand.phone.replace(/\s/g, '')

  return (
    <footer className="foot" ref={ref} id="contact">
      <img className="foot-bg" src={img('media')} alt="" loading="lazy" />
      <div className="foot-in">
        <h2>
          <span className="line"><span>Let’s switch on</span></span>
          <span className="line"><span>the <em>warmth</em> in your home.</span></span>
        </h2>
        <div className="row">
          <button className="btn gold" onClick={book}>Book a consultation</button>
          <a className="btn ghost" href={`tel:${tel}`}>Call the studio</a>
        </div>
        <div className="cols">
          <div><small>Studio</small>{brand.address.map((l) => <p key={l}>{l}</p>)}</div>
          <div><small>Phone</small><a href={`tel:${tel}`}>{brand.phone}</a></div>
          <div><small>Email</small><a href={`mailto:${brand.email}`}>{brand.email}</a></div>
          <div><small>Instagram</small><a href={`https://instagram.com/${brand.instagram.slice(1)}`} target="_blank" rel="noreferrer">{brand.instagram}</a></div>
        </div>
        <div className="base"><Wordmark /><span>© {new Date().getFullYear()} {brand.name}</span></div>
      </div>
    </footer>
  )
}
