import { siteConfig } from '../../config/siteConfig.js'
import Snowfall from './Snowfall.jsx'
import SeasonDecor from './SeasonDecor.jsx'
import './season.css'

export default function SeasonLayer() {
  const season = siteConfig.theme?.season || 'default'
  const winter = siteConfig.seasons?.winter

  if (season !== 'winter' || !winter?.enabled) return null

  const snow = winter.snow || {}

  return (
    <>
      {snow.enabled !== false && (
        <Snowfall count={snow.count ?? 80} maxCount={snow.maxCount ?? 110} />
      )}
      {winter.decorations?.length > 0 && <SeasonDecor />}
    </>
  )
}