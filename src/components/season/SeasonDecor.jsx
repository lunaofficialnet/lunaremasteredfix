import { siteConfig } from '../../config/siteConfig.js'

/** Fixed winter PNGs — pinned to the viewport; sit behind main sections. */
export default function SeasonDecor() {
  const list = (siteConfig.seasons?.winter?.decorations || []).filter((d) => d.layer === 'fixed')
  if (!list.length) return null

  return (
    <div className="season-decor-root" aria-hidden>
      {list.map((d) => (
        <img
          key={d.id}
          src={d.src}
          alt=""
          className={`season-decor season-decor--${d.slot}${d.hideOnMobile ? ' season-decor--hide-mobile' : ''}`}
          style={{
            ...(d.width ? { width: d.width } : {}),
            ...(d.opacity != null ? { opacity: d.opacity } : {}),
            ...(d.rotate != null ? { transform: `rotate(${d.rotate}deg)` } : {}),
          }}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  )
}