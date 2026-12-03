import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig.js'
import SectionSeasonDecor from './season/SectionSeasonDecor.jsx'
import { LunaMark, XIcon, RedditIcon, GithubIcon } from './Icons.jsx'

const social = siteConfig.footer?.socials || {}
const links = siteConfig.footer?.links || []

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        borderTop: '1px solid var(--border)',
        background: 'linear-gradient(180deg, #0b0a14, var(--bg))',
        padding: '40px 0 50px',
        zIndex: 5,
      }}
    >
      <SectionSeasonDecor section="footer" />
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative', zIndex: 2 }}
      >
        {links.length > 0 && (
          <nav className="footer-links" aria-label="Footer">
            {links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="nav-logo" style={{ width: 38, height: 38 }}>
              {siteConfig.site.logoSrc ? <img src={siteConfig.site.logoSrc} alt="" width={18} height={18} /> : <LunaMark size={18} />}
            </span>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>
              © {new Date().getFullYear()} {siteConfig.site.name}. {siteConfig.footer?.note}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[[XIcon, social.x], [RedditIcon, social.reddit], [GithubIcon, social.github]].map(([Icon, href], i) => (
              <a key={i} href={href || '#'} className="social glass">
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
