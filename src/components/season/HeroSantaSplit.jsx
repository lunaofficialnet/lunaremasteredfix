import { siteConfig } from '../../config/siteConfig.js'

function winterSantaAsset() {
  const winter = siteConfig.seasons?.winter
  if (!winter?.enabled || siteConfig.theme?.season !== 'winter') return null
  return (winter.decorations || []).find((d) => d.id === 'santa') || null
}

/** Bottom half — behind left stat cards (z-index 7). */
export function HeroSantaBack() {
  const santa = winterSantaAsset()
  if (!santa) return null
  return (
    <img
      className="hero-santa-half hero-santa-half--back hero-santa-half--hide-mobile"
      src={santa.src}
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden
    />
  )
}

/** Top half — in front of upper left stat card (z-index 9). */
export function HeroSantaFront() {
  const santa = winterSantaAsset()
  if (!santa) return null
  return (
    <img
      className="hero-santa-half hero-santa-half--front hero-santa-half--hide-mobile"
      src={santa.src}
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden
    />
  )
}

/** Single layer when stat cards are hidden (lite / mobile layout). */
export function HeroSantaFlat() {
  const santa = winterSantaAsset()
  if (!santa) return null
  return (
    <img
      className="hero-santa-half hero-santa-half--flat"
      src={santa.src}
      alt=""
      loading="lazy"
      decoding="async"
      aria-hidden
    />
  )
}