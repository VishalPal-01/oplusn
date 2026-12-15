import { img, principles, steps } from '../data.js'
import { gsap, reveals, useGsap } from '../lib.jsx'

const statement = [
  ['We design for', 0], ['how you live:', 1],
  ['rushed mornings, long dinners and every quiet hour in between. Rooms that look lovely now and', 0],
  ['still feel like yours years on.', 1],
]

export default function Story() {
  const ref = useGsap((root) => {
    gsap.fromTo('.statement span', { opacity: 0.12 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
    gsap.fromTo('.arch-small', { yPercent: 25 }, { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.story-grid', scrub: true } })
    gsap.from('.timeline-line', { scaleX: 0, transformOrigin: 'left', ease: 'none',
      scrollTrigger: { trigger: '.process', start: 'top 70%', end: 'bottom 80%', scrub: true } })
    reveals(root)
  })

  return (
    <div ref={ref} id="studio" className="paper">
      <section className="pad">
        <p className="eyebrow">Our approach</p>
        <p className="statement">
          {statement.flatMap(([text, it], i) => text.split(' ').map((w, j) => (
            <span key={`${i}-${j}`} className={it ? 'it' : ''}>{w} </span>
          )))}
        </p>
      </section>

      <section className="pad story-grid">
        <div className="arch-wrap">
          <div className="arch" data-wipe><img src={img('story')} alt="Oak arch wall with a terracotta armchair" loading="lazy" /></div>
          <div className="arch-small"><img src={img('detail_boucle')} alt="Curved bouclé sofa" loading="lazy" /></div>
        </div>
        <div className="story-text">
          <p className="eyebrow" data-rise>The studio</p>
          <h2 data-rise>Every home has<br />its own <em>voice.</em></h2>
          <p data-rise>O+N is a residential interiors studio. We design homes for families who want their rooms to feel calm, warm and unmistakably theirs, and we build what we draw.</p>
          <p data-rise>Before we talk about finishes, we watch where the sun lands, where the bags get dropped and which chair everyone fights over. The design grows from there.</p>
          <blockquote data-rise>“The best rooms don’t ask for attention. They ask you to stay.”</blockquote>
        </div>
      </section>

      <section className="pad principles">
        {principles.map(([n, t, d], i) => (
          <article key={n} data-rise={i * 0.12}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>
        ))}
      </section>

      <section className="pad process">
        <h2 data-rise>From first visit<br />to <em>moving day.</em></h2>
        <div className="timeline-line" />
        <ol>
          {steps.map(([t, d], i) => <li key={t} data-rise={i * 0.1}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </section>
    </div>
  )
}
