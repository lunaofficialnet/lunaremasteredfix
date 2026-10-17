import { useEffect, useRef } from 'react'

/** Canvas of slowly drifting, twinkling dots. */
export default function Stars({ count = 90, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.1 + 0.3,
      s: Math.random() * 0.00006 + 0.00002,
      p: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.002 + 0.0008,
    }))

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const st of stars) {
        st.y -= st.s
        if (st.y < 0) st.y = 1
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * st.sp + st.p))
        ctx.beginPath()
        ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(210, 200, 255, ${a})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return <canvas ref={ref} className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}
