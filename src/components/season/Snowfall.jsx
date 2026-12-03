import { useEffect, useRef } from 'react'
import { usePerformance } from '../../context/PerformanceContext.jsx'

export default function Snowfall({ count = 90, maxCount = 120 }) {
  const ref = useRef(null)
  const { lite, reducedMotion } = usePerformance()
  const flakes = lite ? Math.min(count, 45) : Math.min(count, maxCount)

  useEffect(() => {
    if (reducedMotion || flakes === 0) return undefined

    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: flakes }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.8,
      vy: Math.random() * 0.55 + 0.35,
      vx: Math.random() * 0.25 - 0.12,
      o: Math.random() * 0.45 + 0.35,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.y += p.vy
        p.x += p.vx + Math.sin(p.y * 0.01) * 0.15
        if (p.y > h + 8) {
          p.y = -8
          p.x = Math.random() * w
        }
        if (p.x > w + 8) p.x = -8
        if (p.x < -8) p.x = w + 8

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240, 249, 255, ${p.o})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [flakes, lite, reducedMotion])

  if (reducedMotion) return null

  return <canvas ref={ref} className="season-snow" aria-hidden />
}