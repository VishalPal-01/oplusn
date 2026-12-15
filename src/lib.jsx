import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brand } from './data.js'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scoped GSAP animations with automatic cleanup */
export function useGsap(fn, deps = []) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => fn(ref.current), ref)
    return () => ctx.revert()
  }, deps) // eslint-disable-line
  return ref
}

/** Fade-and-rise for every [data-rise] and curtain wipe for every [data-wipe] in scope */
export function reveals(root) {
  root.querySelectorAll('[data-rise]').forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', delay: Number(el.dataset.rise) || 0,
      scrollTrigger: { trigger: el, start: 'top 90%' } })
  })
  root.querySelectorAll('[data-wipe]').forEach((el) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
    tl.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut' })
    tl.from(el.querySelector('img'), { scale: 1.3, duration: 1.8, ease: 'power3.out' }, 0)
  })
}

// O+N lettering, drawn on a 710 x 710 canvas centred on 0,0
const Letters = () => (
  <g fill="none" stroke="#050403" strokeWidth="13" strokeLinejoin="miter">
    <rect x="-128" y="-24" width="78" height="62" rx="29" />
    <path d="M-24 8H24M0 -17V33" />
    <path d="M56 44V-23L123 38V-30" />
  </g>
)

/** The studio emblem. Below 90px the ring and curved lettering are dropped so O+N stays readable. */
export const Mark = ({ size = 40 }) => {
  const simple = size < 90
  return (
    <svg className="emblem" width={size} height={size} viewBox="-355 -355 710 710" aria-hidden="true">
      <circle r="355" fill="#050403" />
      <circle r={simple ? 318 : 264} fill="#fff" />
      {!simple && <>
        {/* thin ring, open where the lettering sits */}
        <path d="M-6 312A312 312 0 1 1 310 -33" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <path id="studio-arc" d="M14 325A325 325 0 0 0 325 -8" fill="none" />
        <text fill="#fff" fontSize="33" fontWeight="500" fontFamily="'Inter Variable', system-ui, sans-serif">
          <textPath href="#studio-arc" textLength="505" lengthAdjust="spacing">THE DESIGN STUDIO</textPath>
        </text>
      </>}
      <g transform={simple ? 'scale(1.9) translate(2 -6)' : 'translate(-6 4)'}><Letters /></g>
    </svg>
  )
}

export const Wordmark = () => (
  <span className="wordmark"><Mark size={38} /> <span>{brand.name}</span></span>
)
