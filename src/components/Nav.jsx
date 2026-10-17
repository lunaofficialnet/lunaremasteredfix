import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../config/siteConfig.js'
import { LunaMark, XIcon, RedditIcon, GithubIcon, Bolt } from './Icons.jsx'

const links = siteConfig.nav.links.map((l, i) => ({ ...l, active: i === 0 }))
const social = siteConfig.footer?.socials || {}

const ease = [0.22, 1, 0.36, 1]
const LINKS_DELAY_MS = 1900
const SCROLL_AWAY = 120
const SCROLL_BACK = 72

export default function Nav() {
  const [linksOpen, setLinksOpen] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const armedRef = useRef(false)
  const replayingRef = useRef(false)

  useEffect(() => {
    replayingRef.current = true
    setLinksOpen(false)
    const t = setTimeout(() => {
      setLinksOpen(true)
      replayingRef.current = false
    }, LINKS_DELAY_MS)
    return () => clearTimeout(t)
  }, [replayKey])

  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      if (replayingRef.current) {
        lastY = window.scrollY
        return
      }

      const y = window.scrollY
      const scrollingDown = y > lastY + 2
      const scrollingUp = y < lastY - 2

      if (y > SCROLL_AWAY && scrollingDown) {
        armedRef.current = true
        if (linksOpen) setLinksOpen(false)
      }

      if (armedRef.current && scrollingUp && y <= SCROLL_BACK) {
        armedRef.current = false
        setReplayKey((k) => k + 1)
      }

      lastY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [linksOpen])

  return (
    <header className="nav">
      <motion.div
        key={`socials-${replayKey}`}
        className="nav-socials"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.1 } } }}
      >
        {[[XIcon, social.x], [RedditIcon, social.reddit], [GithubIcon, social.github]].map(([Icon, href], i) => (
          <motion.a
            href={href || '#'}
            key={i}
            className="social glass"
            variants={{
              hidden: { opacity: 0, y: -10, scale: 0.8 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } },
            }}
          >
            <Icon />
          </motion.a>
        ))}
      </motion.div>

      <motion.nav
        key={`pill-${replayKey}`}
        layout
        className="nav-pill glass"
        initial={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease, delay: 0.5, layout: { duration: 0.9, ease } }}
        style={{ borderRadius: 14 }}
      >
        <motion.a layout href="#top" className="nav-logo">
          <motion.span
            key={`logo-${replayKey}`}
            initial={{ rotate: -90, scale: 0.6 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.7 }}
            style={{ display: 'grid' }}
          >
            {siteConfig.site.logoSrc ? (
              <img src={siteConfig.site.logoSrc} alt={siteConfig.site.name} width={24} height={24} />
            ) : (
              <LunaMark />
            )}
          </motion.span>
        </motion.a>
        <AnimatePresence mode="wait">
          {linksOpen && (
            <motion.ul
              key={`links-${replayKey}`}
              className="nav-links"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.35 } },
              }}
            >
              {links.map((l) => (
                <motion.li
                  key={l.label}
                  variants={{
                    hidden: { opacity: 0, x: -8, filter: 'blur(6px)' },
                    show: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease } },
                  }}
                >
                  <a href={l.href || '#'} className={l.active ? 'active' : ''}>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>

      <motion.a
        key={`cta-${replayKey}`}
        href={siteConfig.nav.cta.href}
        className="open-app"
        initial={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease, delay: 1.4 }}
      >
        <Bolt />
        <span>
          <strong>{siteConfig.nav.cta.label}</strong>
          <small>{siteConfig.nav.cta.sublabel}</small>
        </span>
      </motion.a>
    </header>
  )
}
