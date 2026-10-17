import { motion } from 'framer-motion'
import RevealText from './RevealText.jsx'
import { LunaMark } from './Icons.jsx'
import { siteConfig } from '../config/siteConfig.js'

const ease = [0.22, 1, 0.36, 1]

/** Shared eyebrow + two-line heading + subtitle used by the storefront sections. */
export default function SectionHead({ eyebrow, title, subtitle, center = false, id }) {
  const [l1, l2] = title.split('\n')
  const logo = siteConfig.site.logoText || 'LUNA'

  return (
    <div className={`sec-head ${center ? 'center' : ''}`} id={id}>
      <motion.span
        className="pill-tag"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      >
        <span className="chip">
          <LunaMark size={10} /> {logo}
        </span>
        {eyebrow}
      </motion.span>
      <h2 className="h-display sec-title">
        <RevealText text={l1} className="grad-text" />
        {l2 && <RevealText text={l2} className="grad-text-dim" delay={0.2} />}
      </h2>
      {subtitle && (
        <motion.p
          className="sec-sub"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.3 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
