import { siteConfig } from '../../config/siteConfig.js'

/** Section winter PNGs — scroll with the page, no parallax. */
export default function SectionSeasonDecor({ section }) {
  const season = siteConfig.theme?.season
  const winter = siteConfig.seasons?.winter

  if (season !== 'winter' || !winter?.enabled) return null

  const items = (winter.decorations || []).filter(
    (d) => d.section === section && !d.heroSantaSplit,
  )
  if (!items.length) return null

  return (
    <div className="season-section-decor" aria-hidden>
      {items.map((d) => (
        <img
          key={d.id}
          src={d.src}
          alt=""
          className={`season-section-decor-img season-section-decor-img--${d.slot}${d.hideOnMobile ? ' season-section-decor-img--hide-mobile' : ''}`}
          style={{
            width: d.width,
            opacity: d.opacity,
            transform:
              d.rotate != null
                ? d.slot === 'center'
                  ? `translate(-50%, -50%) rotate(${d.rotate}deg)`
                  : `rotate(${d.rotate}deg)`
                : d.slot === 'center'
                  ? 'translate(-50%, -50%)'
                  : undefined,
          }}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  )
}