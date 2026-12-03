import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { siteConfig } from '../config/siteConfig.js'
import SectionSeasonDecor from './season/SectionSeasonDecor.jsx'
import './reviews.css'

const ease = [0.22, 1, 0.36, 1]

const Star = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
    <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.9 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" />
  </svg>
)

const Verified = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2 9.6 4.2 6.4 4l-.4 3.2L3.4 9.2 5 12l-1.6 2.8 2.6 2 .4 3.2 3.2-.2L12 22l2.4-2.2 3.2.2.4-3.2 2.6-2L19 12l1.6-2.8-2.6-2L17.6 4l-3.2.2L12 2Zm-1.2 13-3-3 1.4-1.4 1.6 1.6 4-4L16.2 9l-5.4 6Z" />
  </svg>
)

function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function ReviewCard({ r, index }) {
  const date = new Date(r.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  return (
    <motion.article
      className="review-card"
      initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.9, ease, delay: (index % 3) * 0.1 }}
    >
      <div className="review-head">
        <span className="review-avatar">{initials(r.author)}</span>
        <div className="review-who">
          <strong>
            {r.author}
            {r.verified && (
              <span className="review-verified" title="Verified purchase">
                <Verified />
              </span>
            )}
          </strong>
          <span className="review-date">{date}</span>
        </div>
        <div className="review-stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} filled={i < r.rating} />
          ))}
        </div>
      </div>
      <p className="review-text">{r.text}</p>
    </motion.article>
  )
}

export default function Reviews() {
  const { sections, reviews } = siteConfig
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
  return (
    <section className="reviews-section" id="reviews">
      <SectionSeasonDecor section="reviews" />
      <div className="container">
        <SectionHead {...sections.reviews} center />
        <motion.div
          className="reviews-summary"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
        >
          <div className="reviews-stars-lg">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} filled={i < Math.round(avg)} />
            ))}
          </div>
          <span>
            <strong>{avg}</strong> / 5 from {reviews.length} verified reviews
          </span>
        </motion.div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <ReviewCard key={r.id} r={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
