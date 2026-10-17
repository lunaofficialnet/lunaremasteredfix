import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { siteConfig } from '../config/siteConfig.js'
import PurchaseButton from './PurchaseButton.jsx'
import PriceLabel from './PriceLabel.jsx'
import { ArrowUpRight } from './Icons.jsx'
import './tokenshop.css'

const ease = [0.22, 1, 0.36, 1]

function TokenCard({ t, index }) {
  return (
    <motion.article
      className={`token-card ${t.popular ? 'popular' : ''} ${t.outOfStock ? 'oos' : ''}`}
      initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1, ease, delay: 0.1 * index }}
    >
      {t.badge && <span className="token-badge">{t.badge}</span>}

      <div className="token-photo">
        {t.image ? <img src={t.image} alt={t.title} loading="lazy" /> : <div className="photo-fallback" />}
        {t.outOfStock && (
          <div className="token-oos-overlay">
            <strong>{t.outOfStockLabel || 'Out of Stock'}</strong>
            {t.outOfStockMessage && <span>{t.outOfStockMessage}</span>}
          </div>
        )}
      </div>

      <div className="token-body">
        <div className="token-top">
          <div>
            <h3>{t.title}</h3>
            <p className="token-subtitle">{t.subtitle}</p>
          </div>
          <div className="token-price">
            <PriceLabel amount={t.price} currency={t.currency || 'USD'} as="span" />
            <small>{t.priceUnit}</small>
          </div>
        </div>
        <p className="token-desc">{t.description}</p>
        <ul className="token-feats">
          {t.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {t.outOfStock ? (
          <button className="btn btn-ghost token-buy" disabled>
            {t.outOfStockLabel || 'Out of Stock'}
          </button>
        ) : (
          <PurchaseButton
            className="btn btn-primary token-buy"
            sellProductId={t.sellProductId}
            href={t.buyHref}
          >
            Buy Now <ArrowUpRight />
          </PurchaseButton>
        )}
      </div>
    </motion.article>
  )
}

export default function TokenShop() {
  const { sections, tokenShop } = siteConfig
  return (
    <section className="tokens-section" id="tokens">
      <div className="container">
        <SectionHead {...sections.tokens} center />
        <div className="token-grid">
          {tokenShop.map((t, i) => (
            <TokenCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
