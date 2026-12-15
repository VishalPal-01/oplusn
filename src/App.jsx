import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, reduced } from './lib.jsx'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Tour from './components/Tour.jsx'
import Story from './components/Story.jsx'
import Residences from './components/Residences.jsx'
import Details from './components/Details.jsx'
import Services from './components/Services.jsx'
import Footer from './components/Footer.jsx'
import Project from './components/Project.jsx'
import Booking from './components/Booking.jsx'
import Cursor from './components/Cursor.jsx'

const readRoute = () => location.hash.match(/^#\/work\/([\w-]+)/)?.[1] || null
const seen = () => { try { return sessionStorage.getItem('lit') === '1' } catch { return false } }
const remember = () => { try { sessionStorage.setItem('lit', '1') } catch { /* storage blocked */ } }

export default function App() {
  const [slug, setSlug] = useState(readRoute)
  const [intro, setIntro] = useState(() => !readRoute() && !seen())
  const [booking, setBooking] = useState(false)
  const lenis = useRef(null)
  const target = useRef(null)

  useEffect(() => {
    if (reduced()) return
    const l = new Lenis({ lerp: 0.09 })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const raf = (t) => l.raf(t * 1000)
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null }
  }, [])

  // lock scrolling behind the intro and dialogs
  useEffect(() => {
    const lock = intro || booking
    document.documentElement.classList.toggle('locked', lock)
    lock ? lenis.current?.stop() : lenis.current?.start()
  }, [intro, booking])

  useEffect(() => {
    const on = () => setSlug(readRoute())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const scrollTo = useCallback((id, instant) => {
    const el = id === 'top' ? null : document.getElementById(id)
    const y = el ? el.getBoundingClientRect().top + scrollY : 0
    if (lenis.current) lenis.current.scrollTo(y, { immediate: instant, force: true, duration: 1.6 })
    else window.scrollTo(0, y)
  }, [])

  // after a page change: jump to the right place and re-measure scroll triggers
  useEffect(() => {
    const t = setTimeout(() => {
      lenis.current?.resize()
      ScrollTrigger.refresh()
      scrollTo(target.current || 'top', true)
      target.current = null
    }, 60)
    return () => clearTimeout(t)
  }, [slug, scrollTo])

  const open = (s) => { location.hash = `/work/${s}` }
  const go = (id) => {
    if (!slug) return scrollTo(id)
    target.current = id
    location.hash = '/'
  }
  const done = useCallback(() => { remember(); setIntro(false) }, [])
  const replay = () => { scrollTo('top', true); setIntro(true) }
  const book = () => setBooking(true)

  return (
    <>
      {intro && <Intro onDone={done} />}
      <Nav go={go} book={book} replay={replay} />
      <main inert={intro}>
        {slug ? (
          <Project key={slug} slug={slug} open={open} back={() => go('residences')} />
        ) : (
          <>
            <Tour go={go} book={book} />
            <Story />
            <Residences open={open} />
            <Details />
            <Services />
          </>
        )}
        <Footer key={`foot-${slug}`} book={book} />
      </main>
      {booking && <Booking close={() => setBooking(false)} />}
      <Cursor />
    </>
  )
}
