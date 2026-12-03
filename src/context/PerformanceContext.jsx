import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'

const PerformanceContext = createContext({ lite: false, reducedMotion: false })

function resolveLiteMode() {
  const mode = siteConfig.performance?.liteMode ?? 'auto'
  if (mode === 'always') return true
  if (mode === 'off') return false

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return true

  if (window.matchMedia('(pointer: coarse)').matches) return true
  if (window.matchMedia('(max-width: 1100px)').matches) return true

  const cores = navigator.hardwareConcurrency || 8
  if (cores <= 4) return true

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  if (conn?.saveData) return true

  return false
}

export function PerformanceProvider({ children }) {
  const [lite, setLite] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const apply = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const nextLite = resolveLiteMode()
      setReducedMotion(reduced)
      setLite(nextLite)
      document.documentElement.classList.toggle('perf-lite', nextLite)
      document.documentElement.classList.toggle('reduced-motion', reduced)
    }

    apply()
    const queries = ['(prefers-reduced-motion: reduce)', '(pointer: coarse)', '(max-width: 1100px)'].map(
      (q) => window.matchMedia(q),
    )
    queries.forEach((mq) => mq.addEventListener('change', apply))
    window.addEventListener('resize', apply, { passive: true })
    return () => {
      queries.forEach((mq) => mq.removeEventListener('change', apply))
      window.removeEventListener('resize', apply)
    }
  }, [])

  const value = useMemo(
    () => ({
      lite,
      reducedMotion,
      smoothScroll: !lite && (siteConfig.performance?.smoothScroll ?? true),
    }),
    [lite, reducedMotion],
  )

  return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>
}

export function usePerformance() {
  return useContext(PerformanceContext)
}