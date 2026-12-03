import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import HeroBackground from './HeroBackground.jsx'
import Nav from './Nav.jsx'
import RevealText from './RevealText.jsx'
import LiveNumber from './LiveNumber.jsx'
import { siteConfig } from '../config/siteConfig.js'
import { usePerformance } from '../context/PerformanceContext.jsx'
import PurchaseButton from './PurchaseButton.jsx'
import { Database, Scan, ChartIcon, RefreshIcon, FilterIcon, Chevron, SolIcon, Swap } from './Icons.jsx'
import SectionSeasonDecor from './season/SectionSeasonDecor.jsx'
import { HeroSantaBack, HeroSantaFront, HeroSantaFlat } from './season/HeroSantaSplit.jsx'
import './hero.css'

const ease = [0.22, 1, 0.36, 1]
const hero = siteConfig.hero

function useMouseParallax(enabled) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 20 })
  const sy = useSpring(y, { stiffness: 60, damping: 20 })
  useEffect(() => {
    if (!enabled) {
      x.set(0)
      y.set(0)
      return undefined
    }
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        x.set(e.clientX / window.innerWidth - 0.5)
        y.set(e.clientY / window.innerHeight - 0.5)
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [enabled, x, y])
  return [sx, sy]
}

function Floating({ children, amp = 8, dur = 6, delay = 0, className, style, active = true }) {
  if (!active) {
    return <div className={className} style={style}>{children}</div>
  }
  return (
    <motion.div
      className={className}
      style={style}
      animate={{ y: [0, -amp, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.div>
  )
}

function LeftCards({ mx, my, lite }) {
  const px = useTransform(mx, (v) => v * -26)
  const py = useTransform(my, (v) => v * -18)
  return (
    <motion.div className="hero-cards left" style={{ x: px, y: py }}>
      <HeroSantaBack />
      <motion.div
        className="hero-card-slot"
        initial={{ opacity: 0, x: -260, y: 220, rotate: -24 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1.8, ease, delay: 0.9 }}
      >
        <Floating amp={7} dur={6.5} active={!lite}>
          <div className="stat-card glass cap-card">
            <div className="stat-icons">
              <ChartIcon />
              <RefreshIcon />
              <FilterIcon />
            </div>
            <div className="stat-label">{hero.stats.marketCap.label}</div>
            <div className="stat-big">
              {hero.stats.marketCap.prefix}
              <LiveNumber from={hero.stats.marketCap.from} to={hero.stats.marketCap.to} delay={lite ? 0 : 1.2} duration={lite ? 0.8 : 3.2} drift={lite ? 0 : 0.04} decimals={1} />
              {hero.stats.marketCap.suffix}
            </div>
          </div>
        </Floating>
      </motion.div>

      <motion.div
        className="hero-card-slot"
        initial={{ opacity: 0, x: -200, y: 260, rotate: -18 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1.8, ease, delay: 0.75 }}
      >
        <Floating amp={9} dur={7} delay={0.6} active={!lite}>
          <div className="stat-card glass price-card">
            <div className="stat-label">{hero.stats.price.label}</div>
            <div className="stat-price">
              {hero.stats.price.prefix}
              <LiveNumber from={hero.stats.price.from} to={hero.stats.price.to} delay={lite ? 0 : 1} duration={lite ? 0.8 : 3.4} drift={lite ? 0 : 0.01} decimals={1} />
              {hero.stats.price.suffix}
            </div>
            <div className="stat-change">
              <span className="up">+12%</span>
              <span className="faded">vs last month</span>
            </div>
            <div className="price-actions">
              <button className="stake-select">
                Live Stats <Chevron />
              </button>
              <button className="stake-swap">
                <Swap />
              </button>
            </div>
          </div>
        </Floating>
      </motion.div>
      <HeroSantaFront />
    </motion.div>
  )
}

function RightCards({ mx, my, lite }) {
  const px = useTransform(mx, (v) => v * -22)
  const py = useTransform(my, (v) => v * -16)
  return (
    <motion.div className="hero-cards right" style={{ x: px, y: py }}>
      <motion.div
        initial={{ opacity: 0, x: 260, y: 160, rotate: 20 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1.8, ease, delay: 0.95 }}
      >
        <Floating amp={8} dur={6.8} delay={0.3} active={!lite}>
          <div className="stat-card glass sol-card">
            <div className="sol-head">
              <span className="sol-icon">
                <SolIcon />
              </span>
              <div>
                <div className="sol-name">{siteConfig.products[0]?.title || 'Luna Raider'}</div>
                <div className="sol-tag">Online</div>
              </div>
            </div>
            <div className="sol-chart">
              {[34, 30, 12, 0, 6].map((t, i) => (
                <motion.span
                  key={i}
                  style={{ top: t * 1.2, left: `${i * 20}%` }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, ease, delay: 1.8 + i * 0.12 }}
                />
              ))}
            </div>
            <div className="sol-tabs">
              {[
                ['24H', '-$212'],
                ['7D', '+$84'],
                ['30', '+$1.2k'],
                ['Total', '+$4.6k'],
              ].map(([a, b]) => (
                <div key={a}>
                  <span>{a}</span>
                  <small>{b}</small>
                </div>
              ))}
            </div>
          </div>
        </Floating>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 220, y: 240, rotate: 16 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1.8, ease, delay: 1.05 }}
      >
        <Floating amp={6} dur={5.8} delay={1} active={!lite}>
          <div className="stat-card glass reward-card">
            <div className="stat-icons">
              <ChartIcon />
              <RefreshIcon />
              <Chevron />
            </div>
            <div className="stat-label">{hero.stats.rewards.label}</div>
            <div className="stat-big sm">
              {hero.stats.rewards.prefix}
              <LiveNumber from={hero.stats.rewards.from} to={hero.stats.rewards.to} delay={1.3} duration={3.6} drift={0} decimals={1} />
              {hero.stats.rewards.suffix}
            </div>
          </div>
        </Floating>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const { lite } = usePerformance()
  const showStatCards = !lite
  const [mx, my] = useMouseParallax(showStatCards)

  return (
    <section className="hero">
      <SectionSeasonDecor section="hero" />
      <HeroBackground />
      <Nav />

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={lite ? { opacity: 0, y: 10 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: lite ? 0.5 : 1, ease, delay: lite ? 0.1 : 1.7 }}
        >
          <span className="badge-new">{hero.badge.label}</span>
          <motion.span
            className="badge-text"
            initial={lite ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)' }}
            animate={lite ? { opacity: 1 } : { opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: lite ? 0.4 : 0.75, ease, delay: lite ? 0.2 : 2.05 }}
          >
            <Scan /> {hero.badge.text}
          </motion.span>
        </motion.div>

        <h1 className="hero-title h-display">
          {hero.headline.split('\n').map((line, i) => (
            <RevealText
              key={i}
              text={line}
              className={i === 0 ? 'grad-text' : 'grad-text-dim'}
              animate
              delay={0.55 + i * 0.35}
              stagger={0.12}
              mask={false}
            />
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          initial={lite ? { opacity: 0, y: 8 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={lite ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: lite ? 0.45 : 1, ease, delay: lite ? 0.25 : 1.5 }}
        >
          {hero.subheadline}
        </motion.p>

        <div className="hero-ctas">
          <motion.div
            initial={lite ? { opacity: 0, y: 10 } : { opacity: 0, y: 16, scale: 0.92 }}
            animate={lite ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: lite ? 0.45 : 1, ease, delay: lite ? 0.3 : 1.7 }}
          >
            <PurchaseButton
              className="btn btn-primary hero-cta"
              sellProductId={hero.ctaPrimary.sellProductId}
              href={hero.ctaPrimary.href}
            >
              <Database size={14} /> {hero.ctaPrimary.label}
            </PurchaseButton>
          </motion.div>
          <motion.a
            href={hero.ctaSecondary.href}
            className="btn btn-ghost hero-cta"
            initial={lite ? { opacity: 0, y: 10 } : { opacity: 0, y: 16, scale: 0.92 }}
            animate={lite ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: lite ? 0.45 : 1, ease, delay: lite ? 0.35 : 1.85 }}
          >
            {hero.ctaSecondary.label}
          </motion.a>
        </div>
      </div>

      {showStatCards ? (
        <>
          <LeftCards mx={mx} my={my} lite={lite} />
          <RightCards mx={mx} my={my} lite={lite} />
        </>
      ) : (
        <HeroSantaFlat />
      )}
    </section>
  )
}
