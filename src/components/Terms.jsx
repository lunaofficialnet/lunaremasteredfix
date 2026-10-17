import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { siteConfig } from '../config/siteConfig.js'
import './terms.css'

const ease = [0.22, 1, 0.36, 1]

export default function Terms({ standalone = false }) {
  const { sections, terms } = siteConfig
  if (!terms?.sections?.length) return null

  const updated = new Date(terms.lastUpdated).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section
      className={`terms-section${standalone ? ' terms-section--page' : ''}`}
      id="terms"
    >
      <div className="container">
        <SectionHead {...sections.terms} center />
        <motion.p
          className="terms-updated"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          Last updated: {updated}
        </motion.p>

        <div className="terms-doc glass">
          {terms.sections.map((block, i) => (
            <motion.article
              key={block.id}
              className="terms-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.7, ease, delay: Math.min(i * 0.04, 0.35) }}
            >
              <h3>{block.title}</h3>
              <p>{block.content}</p>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="terms-contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          Questions?{' '}
          <a href={siteConfig.links.discord} target="_blank" rel="noreferrer">
            Contact us on Discord
          </a>
          .
        </motion.p>
      </div>
    </section>
  )
}
