import { useState } from 'react'
import { motion } from 'framer-motion'
import RevealText from './RevealText.jsx'
import {
  LunaMark,
  Cube,
  Servers,
  Pulse,
  Blocks,
  EthIcon,
  SolIcon,
  DotIcon,
  BnbIcon,
  AvaxIcon,
  CloseX,
  Tether,
  Chevron,
  Compound,
  Database,
} from './Icons.jsx'
import './bento.css'

const ease = [0.22, 1, 0.36, 1]

const cardAnim = (delay = 0) => ({
  initial: { opacity: 0, y: 60, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-8% 0px' },
  transition: { duration: 1.2, ease, delay },
})

function CardHead({ icon, title, lines }) {
  return (
    <div className="card-head">
      <span className="card-icon">{icon}</span>
      <h3>{title}</h3>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  )
}

function ApiDiagram() {
  return (
    <div className="api-diagram">
      <div className="api-grid" />
      <svg className="api-lines" viewBox="0 0 230 120" preserveAspectRatio="none">
        {['M30 60 H90', 'M140 60 H200', 'M115 18 V40', 'M115 82 V104'].map((d, i) => (
          <g key={d}>
            <path d={d} className="api-line" />
            <path d={d} className="api-line-flow" style={{ animationDelay: `${i * 0.5}s` }} />
          </g>
        ))}
        {[44, 52, 68, 76].map((y) => (
          <path key={y} d={`M40 ${y} C 70 ${y}, 70 60, 92 60`} className="api-line faint" />
        ))}
        {[44, 52, 68, 76].map((y) => (
          <path key={`r${y}`} d={`M190 ${y} C 160 ${y}, 160 60, 138 60`} className="api-line faint" />
        ))}
      </svg>
      <span className="api-node top">API</span>
      <span className="api-node left">API</span>
      <span className="api-node right">API</span>
      <span className="api-node bottom" />
      <div className="api-core">
        <span className="core-orb">
          <LunaMark size={22} />
        </span>
        <small>Process Automation</small>
      </div>
    </div>
  )
}

const orbitIcons = [BnbIcon, AvaxIcon, DotIcon, CloseX, () => <EthIcon size={15} />, () => <EthIcon size={15} />]

function Orbit() {
  return (
    <div className="orbit">
      {[60, 90, 120, 150, 180].map((r, i) => (
        <span
          key={r}
          className="orbit-ring"
          style={{ width: r * 2, height: r * 2, animationDuration: `${18 + i * 6}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
        />
      ))}
      <div className="orbit-spin">
        {orbitIcons.map((Icon, i) => {
          const a = (i / orbitIcons.length) * Math.PI * 2
          return (
            <span key={i} className="orbit-icon" style={{ transform: `translate(${Math.cos(a) * 66}px, ${Math.sin(a) * 50}px)` }}>
              <span className="orbit-counter">
                <Icon />
              </span>
            </span>
          )
        })}
      </div>
      <span className="core-orb big">
        <LunaMark size={26} />
      </span>
    </div>
  )
}

function Portfolio() {
  return (
    <div className="pf-card">
      <div className="pf-top">
        <span className="pf-chip">10X</span>
        <motion.div
          className="pf-gain"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.6 }}
        >
          <BnbIcon size={12} />
          <small>+5.67%</small>
          <strong>$230.13</strong>
        </motion.div>
      </div>
      <div className="pf-pair">
        <span className="pf-coins">
          <i className="c1" />
          <i className="c2" />
        </span>
        BNB/USDT
      </div>
      <div className="pf-label">
        Unrealized PNL <span>Potential</span>
      </div>
      <div className="pf-value">
        <strong>3,166.99</strong> USDT
        <span className="pf-pot">1.09%</span>
      </div>
    </div>
  )
}

const assets = {
  ETH: { icon: <EthIcon size={16} />, eco: 'Ethereum ecosystem', apr: 0.0383, price: 2804 },
  SOL: { icon: <SolIcon size={14} />, eco: 'Solana ecosystem', apr: 0.071, price: 146 },
  DOT: { icon: <DotIcon size={14} />, eco: 'Polkadot ecosystem', apr: 0.118, price: 6.2 },
}

function Calculator() {
  const [asset, setAsset] = useState('ETH')
  const [amount, setAmount] = useState(10000)
  const [unit, setUnit] = useState('USDT')
  const a = assets[asset]
  const usd = unit === 'USDT' ? amount : amount * a.price
  const earn = (days) => ((usd * a.apr * days) / 365).toFixed(2)
  const converted = unit === 'USDT' ? `≈ ${(amount / a.price).toFixed(4)} ${asset}` : `≈ ${(amount * a.price).toFixed(0)} USDT`
  const cycle = () => {
    const keys = Object.keys(assets)
    setAsset(keys[(keys.indexOf(asset) + 1) % keys.length])
  }

  return (
    <div className="calc">
      <svg className="calc-chart" viewBox="0 0 80 420" preserveAspectRatio="none">
        <motion.path
          d="M2 420 C 20 330, 24 230, 40 180 S 70 40, 78 0"
          fill="none"
          stroke="url(#cc)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease, delay: 0.5 }}
        />
        <defs>
          <linearGradient id="cc" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#c4b5fd" />
          </linearGradient>
        </defs>
      </svg>
      <span className="calc-tip">1.6k USDT</span>

      <button className="calc-asset" onClick={cycle}>
        <span className="asset-icon">{a.icon}</span>
        <span>
          <small>Choose Asset</small>
          <strong>
            {asset} <em>({a.eco})</em>
          </strong>
        </span>
        <Chevron />
      </button>

      <div className="calc-box">
        <div className="calc-row-head">
          <span>Enter Staking Amount</span>
          <button className="calc-toggle" onClick={() => setUnit(unit === 'USDT' ? asset : 'USDT')}>
            <small className={unit === 'USDT' ? 'on' : ''}>USDT</small>
            <span className={`switch ${unit !== 'USDT' ? 'flip' : ''}`} />
            <small className={unit !== 'USDT' ? 'on' : ''}>{asset}</small>
          </button>
        </div>
        <label className="calc-input">
          <span className="asset-icon lg">{unit === 'USDT' ? <Tether /> : a.icon}</span>
          <span>
            <small>Enter the Amount</small>
            <span className="calc-amount">
              <input
                type="number"
                value={amount}
                min={0}
                style={{ width: `${Math.max(2, String(amount).length) + 0.6}ch` }}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              />
              <b>{unit === 'USDT' ? 'USDT' : asset}</b>
              <em>{converted}</em>
            </span>
          </span>
        </label>
        {[
          [1, '1 Day Earnings', 'The 1 day, 7 day, 30 day and 365 day earnings'],
          [7, '7 Day Earnings'],
          [30, '30 Day Earnings'],
          [365, '1 Year Earnings'],
        ].map(([d, l, note]) => (
          <div className="calc-earn" key={d}>
            <div>
              <small>{l}</small>
              <strong>
                ${earn(d)} <Compound />
              </strong>
            </div>
            {note && <p>{note}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Bento() {
  return (
    <section className="bento">
      <div className="container bento-grid">
        <div className="bento-col">
          <div className="bento-intro">
            <motion.span className="pill-tag" {...cardAnim(0)}>
              <span className="chip">Luna</span>
              <Database size={11} /> Staking made simple
            </motion.span>
            <h2 className="h-display bento-title">
              <RevealText text="Built for" className="grad-text" />
              <span className="bento-term">
                <RevealText text="Stakers," className="grad-text" delay={0.1} />
                <span className="term-icon">
                  &gt;<i>_</i>
                </span>
              </span>
              <RevealText text="Designed for" className="grad-text-dim" delay={0.2} />
              <RevealText text="Rewards" className="grad-text-dim" delay={0.3} />
            </h2>
            <motion.p className="bento-sub" {...cardAnim(0.3)}>
              Strengthen portfolios with dependable staking infrastructure
            </motion.p>
          </div>

          <motion.article className="card" {...cardAnim(0.1)}>
            <CardHead icon={<Cube />} title="Staking Data API" lines={['180+ supported assets', '+ historical validator data via dashboard & API']} />
            <ApiDiagram />
          </motion.article>
        </div>

        <div className="bento-col mid">
          <motion.article className="card" {...cardAnim(0.15)}>
            <CardHead icon={<Servers />} title="Trusted Validator Network" lines={['Top-rated in the industry', 'Certification standard for staking partners']} />
            <div className="card-visual">
              <Orbit />
            </div>
          </motion.article>
          <motion.article className="card" {...cardAnim(0.25)}>
            <CardHead icon={<Pulse />} title="Liquid Staking Portfolio" lines={['Track every LST position in one place']} />
            <Portfolio />
          </motion.article>
        </div>

        <motion.article className="card calc-card" {...cardAnim(0.3)}>
          <CardHead icon={<Blocks />} title="Staking Calculator" lines={['Asset, partner and scenario based reward estimates']} />
          <Calculator />
        </motion.article>
      </div>
    </section>
  )
}
