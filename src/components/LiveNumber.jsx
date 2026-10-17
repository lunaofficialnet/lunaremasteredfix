import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

/** Counts up from `from` to `to` after `delay`, then keeps drifting upward slightly to feel live. */
export default function LiveNumber({ from = 0, to, delay = 0, duration = 2.4, decimals = 2, drift = 0, format = (v) => v }) {
  const [val, setVal] = useState(from)
  const current = useRef(from)

  useEffect(() => {
    let interval
    const ctrl = animate(from, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        current.current = v
        setVal(v)
      },
      onComplete: () => {
        if (!drift) return
        interval = setInterval(() => {
          const next = current.current + Math.random() * drift
          animate(current.current, next, {
            duration: 0.8,
            onUpdate: (v) => {
              current.current = v
              setVal(v)
            },
          })
        }, 1600)
      },
    })
    return () => {
      ctrl.stop()
      clearInterval(interval)
    }
  }, [from, to, delay, duration, drift])

  return <>{format(val.toFixed(decimals))}</>
}
