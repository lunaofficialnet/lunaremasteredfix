import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz<>/_-=+*#%'

/** Characters resolve left-to-right from random glyphs once the element scrolls into view. */
export default function ScrambleText({ text, className = '', duration = 1200, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [out, setOut] = useState(text.replace(/\S/g, '\u00A0'))

  useEffect(() => {
    if (!inView) return
    let raf
    let start
    const timeout = setTimeout(() => {
      const tick = (t) => {
        if (!start) start = t
        const p = Math.min(1, (t - start) / duration)
        const resolved = Math.floor(p * text.length)
        let s = ''
        for (let i = 0; i < text.length; i++) {
          const c = text[i]
          if (c === ' ' || i < resolved) s += c
          else if (i < resolved + 6) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          else s += '\u00A0'
        }
        setOut(s)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(raf)
    }
  }, [inView, text, duration, delay])

  return (
    <span ref={ref} className={className} style={{ whiteSpace: 'pre' }}>
      {out}
    </span>
  )
}
