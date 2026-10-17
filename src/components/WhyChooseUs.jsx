import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { siteConfig } from '../config/siteConfig.js'
import './why.css'

const ease = [0.22, 1, 0.36, 1]

export default function WhyChooseUs() {
  const { sections, whyChooseUs } = siteConfig
  return (
    <section className="why-section" id="why">
      <div className="container">
        <SectionHead {...sections.why} center />
        <div className="why-grid">
          {whyChooseUs.map((w, i) => (
            <motion.article
              key={w.id}
              className="why-card"
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-6% 0px' }}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
            >
              <span className="why-icon">{w.icon}</span>
              <h3>{w.title}</h3>
              <p>{w.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
