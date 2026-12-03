import { motion } from 'framer-motion'
import { usePerformance } from '../context/PerformanceContext.jsx'

const wordVariantsFull = {
  hidden: { y: '110%', opacity: 0, filter: 'blur(10px)', rotate: 4 },
  show: (i) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    rotate: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i },
  }),
}

const wordVariantsLite = {
  hidden: { y: '100%', opacity: 0 },
  show: (i) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: i },
  }),
}

/**
 * Splits text into words that rise out of a clipping mask with a blur.
 * `animate` forces play-on-mount (used in hero); otherwise plays when scrolled into view.
 */
export default function RevealText({
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  animate = false,
  as = 'span',
  /** Set false on large display type so descenders (g, y) are not clipped. */
  mask = true,
}) {
  const { lite } = usePerformance()
  const wordVariants = lite ? wordVariantsLite : wordVariantsFull
  const words = text.split(' ')
  const Tag = motion[as]
  const trigger = animate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }

  return (
    <Tag {...trigger} style={{ display: 'block' }}>
      {words.map((w, i) => (
        <span className={`reveal-word${mask ? '' : ' reveal-word--open'}`} key={i}>
          <motion.span className={className} variants={wordVariants} custom={delay + i * stagger}>
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </Tag>
  )
}
