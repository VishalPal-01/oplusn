import { useEffect, useRef } from 'react'
import { brand } from '../data.js'

export default function Booking({ close }) {
  const ref = useRef(null)
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close() }, [])

  const send = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nHome: ${f.home}\n\n${f.note}`
    location.href = `mailto:${brand.email}?subject=${encodeURIComponent('Consultation request')}&body=${encodeURIComponent(body)}`
    close()
  }

  return (
    <dialog ref={ref} className="booking" data-lenis-prevent onClose={close} onClick={(e) => e.target === ref.current && close()}>
      <form onSubmit={send}>
        <button type="button" className="x" onClick={close} aria-label="Close">✕</button>
        <h2>Tell us about <em>your home.</em></h2>
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>Home type<select name="home"><option>Apartment</option><option>Bungalow</option><option>Villa</option><option>Other</option></select></label>
        <label>Anything we should know<textarea name="note" rows="3" /></label>
        <button className="btn gold">Open email to send</button>
      </form>
    </dialog>
  )
}
