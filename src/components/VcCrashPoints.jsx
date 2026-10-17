import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../config/siteConfig.js'
import PurchaseButton from './PurchaseButton.jsx'
import { usePricing } from '../context/PricingContext.jsx'
import { ArrowUpRight, Bolt } from './Icons.jsx'
import './vccrash.css'

const ease = [0.22, 1, 0.36, 1]

const defaultSteps = [
  { title: 'Purchase', text: 'Pick a point tier' },
  { title: 'Credit', text: 'Added to LUNA account' },
  { title: 'Crash', text: '1 pt per VC crash' },
]

export default function VcCrashPoints() {
  const { formatPrice } = usePricing()
  const money = (amount, currency = 'USD') => {
    const p = formatPrice(amount, currency)
    return `${p.approx ? '≈ ' : ''}${p.primary}`
  }

  const cfg = siteConfig.vcCrashPoints
  if (!cfg?.enabled) return null

  const section = cfg.section ?? siteConfig.sections.vcCrashPoints
  const { explainer, packs, buyCta, steps = defaultSteps, comingSoon } = cfg
  const soon = comingSoon?.enabled
  const maxPoints = useMemo(() => Math.max(...packs.map((p) => p.points)), [packs])

  const [selected, setSelected] = useState(packs.find((p) => p.popular)?.id ?? packs[0]?.id)
  const pack = packs.find((p) => p.id === selected) ?? packs[0]
  if (!pack) return null

  const perPoint = pack.price / pack.points
  const crashes = pack.points / (explainer.costPerCrash || 1)

  return (
    <section className="vc-section" id="vc-points">
      <div className="container">
        <motion.div
          className={`vc-panel${soon ? ' vc-panel--soon' : ''}`}
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 1, ease }}
        >
          <div className="vc-aura vc-aura-a" aria-hidden />
          <div className="vc-aura vc-aura-b" aria-hidden />

          <div className="vc-panel-body" aria-hidden={soon || undefined}>
          <header className="vc-head">
            <span className="vc-tag">
              <Bolt size={12} /> {section.eyebrow}
            </span>
            <h2 className="vc-title h-display">
              <span className="grad-text">{section.title}</span>
            </h2>
            <p className="vc-sub">{section.subtitle}</p>
            <p className="vc-note">{explainer.creditNote}</p>
          </header>

          <div className="vc-flow" aria-label="How crash points work">
            {steps.map((s, i) => (
              <div key={i} className="vc-flow-step">
                <span className="vc-flow-dot">{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.text}</p>
                </div>
                {i < steps.length - 1 && <span className="vc-flow-line" aria-hidden />}
              </div>
            ))}
          </div>

          <div className="vc-stats">
            <span>
              <em>{explainer.tokensRequired}</em> tokens
            </span>
            <span>
              <em>{explainer.costPerCrash}</em> {explainer.costLabel}
            </span>
            <span className="vc-stats-feature">{explainer.featureName}</span>
          </div>

          <div className="vc-tiers" role="radiogroup" aria-label="Crash point tiers">
            {packs.map((p) => {
              const on = p.id === selected
              const scale = 0.28 + (p.points / maxPoints) * 0.72
              const per = p.price / p.points
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={`vc-tier ${on ? 'on' : ''}`}
                  style={{ '--h': scale }}
                  onClick={() => setSelected(p.id)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                >
                  {(p.badge || p.popular) && (
                    <span className="vc-tier-flag">{p.badge || 'Popular'}</span>
                  )}
                  <div className="vc-tier-visual" aria-hidden>
                    <motion.span
                      className="vc-tier-bar"
                      animate={{ scaleY: on ? 1.04 : 1 }}
                      transition={{ duration: 0.4, ease }}
                    />
                    <span className="vc-tier-glow" />
                  </div>
                  <span className="vc-tier-pts mono">{p.points}</span>
                  <span className="vc-tier-label">points</span>
                  <span className="vc-tier-price">{money(p.price, p.currency)}</span>
                  <span className="vc-tier-each mono">{money(per, p.currency)} / pt</span>
                </motion.button>
              )
            })}
          </div>

          <div className="vc-checkout glass">
            <div className="vc-preview">
              <span className="vc-preview-label">You get</span>
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={pack.id}
                  className="vc-preview-main"
                  initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease }}
                >
                  <strong className="mono">{pack.points}</strong>
                  <span>crash points</span>
                  <small>≈ {crashes} {explainer.featureName} uses · {money(perPoint, pack.currency)} per point</small>
                </motion.div>
              </AnimatePresence>
            </div>
            <PurchaseButton
              className="btn btn-primary vc-cta"
              sellProductId={pack.sellProductId}
              href={pack.buyHref}
            >
              {buyCta} <ArrowUpRight />
            </PurchaseButton>
          </div>
          </div>

          {soon && (
            <motion.div
              className="vc-soon-overlay"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.15 }}
            >
              <div className="vc-soon-card glass">
                <span className="vc-soon-title">{comingSoon.title || 'Coming Soon'}</span>
                {comingSoon.message && <p className="vc-soon-message">{comingSoon.message}</p>}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
