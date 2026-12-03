import { useEffect } from 'react'
import { siteConfig } from './siteConfig.js'

/** Maps the active season's palette from siteConfig onto the design's CSS variables. */
export function applyTheme() {
  const { season, colors } = siteConfig.theme
  const c = colors[season] || colors.default
  const root = document.documentElement.style
  const map = {
    '--bg': c.background,
    '--bg-2': c.backgroundSecondary,
    '--text': c.text,
    '--muted': c.textMuted,
    '--border': c.border,
    '--purple': c.primary,
    '--purple-2': c.primaryLight,
    '--accent': c.accent,
    '--accent-glow': c.accentGlow,
    '--green': c.success,
    '--warning': c.warning,
    '--error': c.error,
  }
  for (const [k, v] of Object.entries(map)) if (v) root.setProperty(k, v)

  document.documentElement.dataset.season = season
  document.documentElement.classList.toggle('theme-winter', season === 'winter')
  document.documentElement.classList.toggle('theme-halloween', season === 'halloween')
}

export function useTheme() {
  useEffect(() => {
    applyTheme()
  }, [])
}

export default useTheme
