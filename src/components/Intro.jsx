import { useEffect, useRef, useState } from 'react'
import { brand, img } from '../data.js'
import { gsap, Mark, reduced } from '../lib.jsx'

/** Dark room + torch that follows the pointer → flip the switch → lights come on → studio name */
export default function Intro({ onDone }) {
  const root = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (on) return
    const el = root.current
    const target = { x: innerWidth * 0.7, y: innerHeight * 0.55 }
    const pos = { ...target }
    let touched = false, raf, t = 0
    const move = (e) => { touched = true; target.x = e.clientX; target.y = e.clientY }
    const tick = () => {
      t += 0.012
      if (!touched && !reduced()) { // drifts on its own until you take over
        target.x = innerWidth * (0.5 + 0.28 * Math.sin(t))
        target.y = innerHeight * (0.58 + 0.12 * Math.cos(t * 1.7))
      }
      pos.x += (target.x - pos.x) * 0.09; pos.y += (target.y - pos.y) * 0.09
      el.style.setProperty('--x', `${pos.x}px`); el.style.setProperty('--y', `${pos.y}px`)
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    tick()
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [on])

  const flip = () => {
    if (on) return
    setOn(true)
    if (reduced()) return onDone()
    const q = gsap.utils.selector(root)
    gsap.timeline({ onComplete: onDone })
      .to(q('.intro-ask'), { opacity: 0, y: -20, duration: 0.45 }, 0.15)
      .to(q('.intro-torch, .intro-orb'), { opacity: 0, duration: 0.6 }, 0.2)
      // flicker like a real lamp warming up
      .to(q('.intro-lit'), { keyframes: { opacity: [0, 0.55, 0.12, 0.8, 0.45, 1] }, duration: 0.9, ease: 'none' }, 0.25)
      .from(q('.intro-brand .mark'), { opacity: 0, y: 20, duration: 0.7 }, 1.2)
      .from(q('.intro-brand b'), { opacity: 0, y: 40, filter: 'blur(12px)', stagger: 0.04, duration: 0.8, ease: 'power3.out' }, 1.3)
      .from(q('.intro-brand em'), { opacity: 0, y: 14, duration: 0.8 }, 2.2)
      .to(q('.intro-brand'), { opacity: 0, y: -30, duration: 0.6 }, 4.1)
      .to(root.current, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 4.6)
  }

  return (
    <div className={`intro ${on ? 'is-on' : ''}`} ref={root}>
      <img className="intro-dark" src={img('bedroom')} alt="" />
      <img className="intro-torch" src={img('bedroom')} alt="" />
      <img className="intro-lit" src={img('bedroom')} alt="" />
      <div className="intro-orb"><Mark size={42} /></div>

      <div className="intro-ask">
        <h1>Every space is waiting<br />for its <em>perfect glow.</em></h1>
        <button className="switch" onClick={flip} aria-label="Turn the lights on and enter the site">
          <span className="rocker" />
        </button>
        <p className="switch-label">Lights on</p>
        <p className="hint">Move to look around · tap the switch</p>
      </div>

      <div className="intro-brand" aria-hidden={!on}>
          <div className="mark"><Mark size={190} /></div>
          <h2>{brand.name.toUpperCase().split(' ').map((w, i) => (
            <span key={i}>{[...w].map((c, j) => <b key={j}>{c}</b>)} </span>
          ))}</h2>
          <em>{brand.tagline}</em>
      </div>

      <button className="skip" onClick={onDone}>Skip</button>
    </div>
  )
}
