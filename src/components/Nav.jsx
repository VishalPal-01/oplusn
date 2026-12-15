import { useEffect, useState } from 'react'
import { brand } from '../data.js'
import { Wordmark } from '../lib.jsx'

const links = [['Studio', 'studio'], ['Residences', 'residences'], ['Details', 'details'], ['Services', 'services']]

export default function Nav({ go, book, replay }) {
  const [state, setState] = useState({ solid: false, hidden: false })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = scrollY
    const on = () => {
      const tour = document.querySelector('.tour')
      const end = tour ? tour.offsetTop + tour.offsetHeight - 80 : 60
      setState({ solid: scrollY > end, hidden: scrollY > last && scrollY > 120 })
      last = scrollY
    }
    addEventListener('scroll', on, { passive: true }); on()
    return () => removeEventListener('scroll', on)
  }, [])

  const jump = (id) => { setOpen(false); go(id) }

  return (
    <header className={`nav ${state.solid ? 'solid' : ''} ${state.hidden && !open ? 'hidden' : ''} ${open ? 'open' : ''}`}>
      <button onClick={() => jump('top')} aria-label={`${brand.name}, home`}><Wordmark /></button>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      <nav>
        {links.map(([l, id]) => <button key={id} className="u" onClick={() => jump(id)}>{l}</button>)}
        <button className="u" onClick={() => { setOpen(false); replay() }}>Lights off</button>
        <button className="pill" onClick={() => { setOpen(false); book() }}>Book a visit</button>
      </nav>
    </header>
  )
}
