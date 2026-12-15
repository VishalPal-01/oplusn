import { useEffect, useRef, useState } from 'react'

/** Round black cursor that appears over anything with data-cursor="label" */
export default function Cursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor || '')
    }
    const tick = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18
      if (ref.current) ref.current.style.translate = `${cx}px ${cy}px`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    tick()
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return <div ref={ref} className={`cursor ${label ? 'on' : ''}`} aria-hidden="true"><i>{label}</i></div>
}
