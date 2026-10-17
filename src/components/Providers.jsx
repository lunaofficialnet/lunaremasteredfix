import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useMemo } from 'react'
import RevealText from './RevealText.jsx'
import Stars from './Stars.jsx'
import Box3D from './Box3D.jsx'
import { ArrowUpRight, LunaMark, EthIcon, NearIcon, PolygonIcon, XrpIcon } from './Icons.jsx'
import './providers.css'

const ease = [0.22, 1, 0.36, 1]

function DotMatrix({ seed = 1, density = 0.35 }) {
  const dots = useMemo(() => {
    let s = seed * 9301
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: 14 * 14 }, () => rnd() < density)
  }, [seed, density])
  return (
    <div className="dot-matrix">
      {dots.map((on, i) => (
        <i key={i} className={on ? 'on' : ''} style={on ? { animationDelay: `${(i % 17) * 0.23}s` } : undefined} />
      ))}
    </div>
  )
}

function IconFace({ children, filled }) {
  return <div className={`icon-face ${filled ? 'filled' : ''}`}>{children}</div>
}

const cubes = [
  {
    label: 'stakeTokens()',
    rotate: 32,
    faces: { front: <IconFace><EthIcon size={30} color="#f4f2ff" /></IconFace>, left: <DotMatrix seed={3} />, right: <DotMatrix seed={5} /> },
  },
  {
    label: 'validateBlock()',
    rotate: 45,
    faces: {
      left: <IconFace><NearIcon size={26} /></IconFace>,
      front: <IconFace filled><PolygonIcon size={22} /></IconFace>,
      right: <DotMatrix seed={7} />,
    },
  },
  {
    label: 'claimRewards()',
    rotate: -32,
    faces: { front: <IconFace><XrpIcon size={28} /></IconFace>, right: <DotMatrix seed={11} density={0.25} />, left: <DotMatrix seed={2} /> },
  },
]

function Cube({ label, rotate, faces, index }) {
  return (
    <motion.div
      className="cube-slot"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.4, ease, delay: 0.15 * index }}
    >
      <motion.div
        className="cube-float"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.7 }}
      >
        <span className="cube-label mono">{label}</span>
        <div className="cube-scene">
          <div className="cube-rot" style={{ transform: `rotateX(-16deg) rotateY(${rotate}deg)` }}>
            <Box3D w={180} h={180} d={180} className="cube" faces={faces} />
          </div>
        </div>
      </motion.div>
      <div className="base-scene">
        <div className="cube-rot" style={{ transform: `rotateX(-16deg) rotateY(${rotate}deg)` }}>
          <Box3D w={236} h={24} d={236} className="base" />
        </div>
      </div>
      <div className="cube-floor-glow" />
    </motion.div>
  )
}

export default function Providers() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['-10%', '20%'])

  return (
    <section className="providers" ref={ref}>
      <Stars count={110} />
      <motion.div className="providers-glow" style={{ y: glowY }} />

      <div className="container providers-head">
        <div>
          <motion.span
            className="pill-tag"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="chip">
              <LunaMark size={10} /> Luna
            </span>
          </motion.span>
          <h2 className="h-display providers-title">
            <RevealText text="Stake With Trusted" className="grad-text" />
            <RevealText text="Validator Partners" className="grad-text-dim" delay={0.25} />
          </h2>
          <motion.p
            className="providers-sub"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.4 }}
          >
            Delegate with confidence and skip weeks of research by choosing an audited validator partner
          </motion.p>
          <motion.div
            className="providers-btns"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.55 }}
          >
            <a href="#" className="btn btn-primary">
              Browse Validators <ArrowUpRight />
            </a>
            <a href="#" className="btn btn-ghost">
              Learn More <ArrowUpRight />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="providers-aside"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
        >
          <svg className="hex-icon" width="70" height="44" viewBox="0 0 70 44" fill="none" stroke="#c9c6d8" strokeWidth="1.2">
            <path d="M14 14 26 8l12 6v13l-12 6-12-6V14Zm0 0 12 6 12-6M26 20v13" />
            <path d="M34 7 46 1l12 6v13l-12 6-12-6V7Zm0 0 12 6 12-6M46 13v13" />
          </svg>
          <h3>+20% Rewards</h3>
          <p>Our vetted partners deliver standout yields, and we back every claim with on-chain data</p>
          <span>Worry-free Staking</span>
        </motion.div>
      </div>

      <motion.div
        className="container cubes-panel"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-5% 0px' }}
        transition={{ duration: 1.4, ease }}
      >
        <div className="floor">
          <div className="floor-grid" />
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="floor-dash" style={{ left: `${8 + i * 13}%`, top: `${30 + (i % 3) * 22}%`, animationDelay: `${i * 0.8}s` }} />
          ))}
        </div>
        <div className="cubes-row">
          {cubes.map((c, i) => (
            <Cube key={c.label} {...c} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
