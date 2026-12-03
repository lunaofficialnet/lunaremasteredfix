import { motion } from 'framer-motion'
import { usePerformance } from '../context/PerformanceContext.jsx'

// Shapes are drawn in a 1920x1080 space and scaled with `slice` so they always cover the viewport.
const outer = 'M840 40 L1600 380 L1560 520 L1180 1020 L360 760 L250 470 Z'
const inner = 'M900 250 L1420 480 L1150 850 L540 700 L470 500 Z'
const shardA = 'M0 0 L640 0 L230 560 L0 460 Z'
const shardB = 'M1920 0 L1240 0 L1720 640 L1920 560 Z'
const shardC = 'M260 1080 L820 820 L1180 1080 Z'

const streaks = [
  { d: 'M840 40 L1600 380', dur: 6, delay: 0.4 },
  { d: 'M1560 520 L1180 1020', dur: 6.5, delay: 1.6 },
  { d: 'M1180 1020 L360 760', dur: 7.5, delay: 0.9 },
  { d: 'M250 470 L840 40', dur: 6.5, delay: 2.4 },
  { d: 'M470 500 L900 250', dur: 5, delay: 1.2 },
  { d: 'M1420 480 L1150 850', dur: 5.2, delay: 2.8 },
  { d: 'M1150 850 L540 700', dur: 5.5, delay: 0.2 },
  { d: 'M360 760 L250 470', dur: 4, delay: 3.6 },
]

export default function HeroBackground() {
  const { lite } = usePerformance()

  return (
    <div className={`hero-bg${lite ? ' hero-bg--lite' : ''}`} aria-hidden>
      <motion.svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        className="hero-bg-svg"
        initial={lite ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: lite ? 0.4 : 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id="hb-outer" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#141320" />
            <stop offset="0.55" stopColor="#0b0a12" />
            <stop offset="1" stopColor="#07070c" />
          </linearGradient>
          <linearGradient id="hb-inner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#100f19" />
            <stop offset="1" stopColor="#08080e" />
          </linearGradient>
          <linearGradient id="hb-shard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#100f19" />
            <stop offset="1" stopColor="#07070c" />
          </linearGradient>
          <linearGradient id="hb-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
            <stop offset="0.5" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.07)" />
          </linearGradient>
          <radialGradient id="hb-center" cx="0.5" cy="0.55" r="0.45">
            <stop offset="0" stopColor="rgba(120,80,220,0.1)" />
            <stop offset="1" stopColor="rgba(120,80,220,0)" />
          </radialGradient>
          <filter id="hb-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="hb-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>

        <path d={shardA} fill="url(#hb-shard)" />
        <path d={shardB} fill="url(#hb-shard)" />
        <path d={shardC} fill="url(#hb-shard)" opacity="0.8" />

        <path d={outer} fill="url(#hb-outer)" stroke="url(#hb-edge)" strokeWidth="1.5" />
        <path d={inner} fill="url(#hb-inner)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <rect x="0" y="0" width="1920" height="1080" fill="url(#hb-center)" />
        <ellipse cx="960" cy="640" rx="260" ry="120" fill="url(#hb-dots)" opacity="0.7" />

        {!lite && (
          <g filter="url(#hb-glow)">
            {streaks.map((s, i) => (
              <path
                key={i}
                d={s.d}
                className="streak"
                pathLength="1000"
                style={{ animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
              />
            ))}
          </g>
        )}
      </motion.svg>

      {!lite && (
        <motion.div
          className="hero-beam"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.8 }}
        />
      )}
      <div className="hero-vignette" />
    </div>
  )
}
