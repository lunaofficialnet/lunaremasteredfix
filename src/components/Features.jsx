import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import RevealText from './RevealText.jsx'
import ScrambleText from './ScrambleText.jsx'
import { Database, Swap, Sparkle } from './Icons.jsx'
import './features.css'

const ease = [0.22, 1, 0.36, 1]

const CX = 600
const CY = 700
const R = 560

function Globe() {
  const meridians = [0.18, 0.42, 0.66, 0.88]
  const latitudes = [0.18, 0.38, 0.58, 0.78]
  const comets = [
    { d: `M ${CX - R * 0.66} ${CY} A ${R * 0.66} ${R} 0 0 1 ${CX} ${CY - R}`, dur: 4.2, delay: 0.5 },
    { d: `M ${CX + R * 0.88} ${CY} A ${R * 0.88} ${R} 0 0 0 ${CX} ${CY - R}`, dur: 5, delay: 1.8 },
    { d: `M ${CX - R} ${CY - R * 0.38} L ${CX + R} ${CY - R * 0.38}`, dur: 6, delay: 0.2 },
    { d: `M ${CX + R} ${CY - R * 0.58} L ${CX - R} ${CY - R * 0.58}`, dur: 6.5, delay: 2.6 },
    { d: `M ${CX - R * 0.42} ${CY} A ${R * 0.42} ${R} 0 0 1 ${CX} ${CY - R}`, dur: 4.6, delay: 3.2 },
  ]

  return (
    <svg className="globe" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id="g-fill" cx="0.5" cy="1" r="0.8">
          <stop offset="0" stopColor="rgba(60,40,120,0.18)" />
          <stop offset="1" stopColor="rgba(10,10,18,0)" />
        </radialGradient>
        <linearGradient id="g-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
        <mask id="g-mask">
          <rect width="1200" height="700" fill="url(#g-fade)" />
        </mask>
        <filter id="g-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g mask="url(#g-mask)" stroke="rgba(255,255,255,0.09)" fill="none" strokeWidth="1">
        <circle cx={CX} cy={CY} r={R} fill="url(#g-fill)" />
        <line x1={CX} y1={CY - R} x2={CX} y2={CY} />
        {meridians.map((m) => (
          <ellipse key={m} cx={CX} cy={CY} rx={R * m} ry={R} />
        ))}
        {latitudes.map((l) => {
          const y = CY - R * l
          const half = Math.sqrt(R * R - (R * l) ** 2)
          return <line key={l} x1={CX - half} y1={y} x2={CX + half} y2={y} />
        })}
      </g>
      <g filter="url(#g-glow)">
        {comets.map((c, i) => (
          <path
            key={i}
            d={c.d}
            pathLength="1000"
            className="comet"
            style={{ animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
          />
        ))}
      </g>
    </svg>
  )
}

const features = [
  { title: ['Stake in ', 'One Click'], text: 'Effortless one-tap staking access', pos: { left: '27%', top: '6%' }, delay: 0.1 },
  { title: ['Full Transparency'], text: 'Audit every node for yourself', pos: { left: '52%', top: '18%' }, delay: 0.25 },
  { title: ['Competitive Yields'], text: 'Rates that outpace traditional savings', pos: { left: '10%', top: '46%' }, delay: 0.4 },
  { title: ['Rigorous Vetting'], text: 'Thorough node checks keep funds secure', pos: { left: '70%', top: '46%' }, delay: 0.55 },
]

function FeatureCard({ title, text, pos, delay }) {
  return (
    <motion.div
      className="feat"
      style={pos}
      initial={{ opacity: 0, y: 30, scale: 0.94, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5 + delay * 4, repeat: Infinity, ease: 'easeInOut' }}
        className="feat-inner"
      >
        <div className="feat-card">
          <h4>
            {title[0]}
            {title[1] && <span>{title[1]}</span>}
          </h4>
          <p>{text}</p>
        </div>
        <span className="feat-node">
          <Swap />
        </span>
      </motion.div>
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.85, 1])
  const frameOpacity = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="features" ref={ref}>
      <motion.div className="feat-frames" style={{ scale: frameScale, opacity: frameOpacity }} aria-hidden>
        <span className="frame f1" />
        <span className="frame f2" />
      </motion.div>
      <div className="feat-glow" />

      <div className="feat-head">
        <motion.div
          className="feat-icon"
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        >
          <span className="layer l3" />
          <span className="layer l2" />
          <span className="layer l1">
            <Database size={18} />
          </span>
        </motion.div>
        <h2 className="h-display feat-title">
          <RevealText text="Highlights" className="grad-text" />
          <ScrambleText text="of the Luna Platform" className="grad-text-dim" delay={350} duration={1400} />
        </h2>
        <motion.p
          className="feat-sub"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          The clearest, simplest way to stake with no lockups, so you can earn with total peace of mind
        </motion.p>
      </div>

      <div className="feat-stage">
        <Globe />
        {features.map((f) => (
          <FeatureCard key={f.text} {...f} />
        ))}
        <motion.div
          className="zero-card"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
        >
          <div className="zero-inner">
            <div className="zero-tabs mono">
              <span>Flexibility</span>
              <span>Instant</span>
              <span>Fluidity</span>
            </div>
            <span className="zero-spark">
              <Sparkle />
            </span>
            <p className="mono-ish">Stake and unstake whenever you like (with flexible terms)</p>
            <h3>Zero Lockup</h3>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
