import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import Stars from './Stars.jsx'
import { siteConfig } from '../config/siteConfig.js'
import { usePerformance } from '../context/PerformanceContext.jsx'
import PurchaseButton from './PurchaseButton.jsx'
import PriceLabel from './PriceLabel.jsx'
import { ArrowUpRight, Bolt } from './Icons.jsx'
import './products.css'

const ease = [0.22, 1, 0.36, 1]

const Check = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12 5 5 9-11" />
  </svg>
)

function ProductCard({ p, index }) {
  const { lite } = usePerformance()
  return (
    <motion.article
      className={`product-card ${p.highlighted ? 'featured' : ''}`}
      initial={lite ? { opacity: 0, y: 24 } : { opacity: 0, y: 60, filter: 'blur(8px)' }}
      whileInView={lite ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1.1, ease, delay: 0.12 * index }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`)
        e.currentTarget.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`)
      }}
    >
      {p.badge && <span className="product-badge">{p.badge}</span>}

      <div className="product-photo">
        {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <div className="photo-fallback" />}
        <span className={`product-status ${p.status === 'online' ? 'on' : 'off'}`}>
          <i /> {p.status === 'online' ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="product-body">
        <div className="product-top">
          <h3>{p.title}</h3>
          <div className="product-price">
            <PriceLabel amount={p.price} currency={p.currency || 'USD'} as="span" />
            <small>one-time</small>
          </div>
        </div>
        <p className="product-desc">{p.description}</p>

        <ul className="product-feats">
          {p.features.map((f) => (
            <li key={f}>
              <span className="feat-check">
                <Check />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <PurchaseButton
          className={`btn ${p.highlighted ? 'btn-primary' : 'btn-ghost'} product-buy`}
          sellProductId={p.sellProductId}
          href={p.buyHref}
        >
          <Bolt size={13} /> Purchase Now <ArrowUpRight />
        </PurchaseButton>
      </div>
    </motion.article>
  )
}

export default function Products() {
  const { sections, products } = siteConfig
  const { lite } = usePerformance()
  return (
    <section className="products-section" id="products">
      {!lite && <Stars count={70} />}
      <div className="container">
        <SectionHead {...sections.products} />
        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
