import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { siteConfig } from '../config/siteConfig.js'
import './cursor-spotlight.css'

const SPRING = { stiffness: 180, damping: 32, mass: 0.55 }

export default function CursorSpotlight() {
  const enabled = siteConfig.features?.cursorSpotlight ?? true
  const [active, setActive] = useState(false)
  const seen = useRef(false)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, SPRING)
  const y = useSpring(py, SPRING)

  const xWide = useSpring(px, { stiffness: 70, damping: 28, mass: 1.1 })
  const yWide = useSpring(py, { stiffness: 70, damping: 28, mass: 1.1 })

  useEffect(() => {
    if (!enabled) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      if (!seen.current) {
        seen.current = true
        x.jump(e.clientX)
        y.jump(e.clientY)
        xWide.jump(e.clientX)
        yWide.jump(e.clientY)
        setActive(true)
      }
      px.set(e.clientX)
      py.set(e.clientY)
    }

    const onEnter = () => seen.current && setActive(true)
    const onLeave = () => setActive(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerenter', onEnter)
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerenter', onEnter)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <motion.div
      className="cursor-spotlight"
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: active ? 0.35 : 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="cursor-spotlight-bloom cursor-spotlight-bloom--wide"
        style={{ x: xWide, y: yWide }}
      />
      <motion.div className="cursor-spotlight-bloom" style={{ x, y }} />
    </motion.div>
  )
}
