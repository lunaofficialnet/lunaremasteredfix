import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig.js'
import { applyTheme } from '../config/useTheme.js'
import Terms from '../components/Terms.jsx'
import Footer from '../components/Footer.jsx'
import { LunaMark } from '../components/Icons.jsx'

export default function TermsPage() {
  useEffect(() => {
    applyTheme()
    document.title = `Terms of Service — ${siteConfig.site.name}`
    window.scrollTo(0, 0)
  }, [])

  if (!siteConfig.features?.terms || !siteConfig.terms?.sections?.length) {
    return <Navigate to="/" replace />
  }

  const { site } = siteConfig

  return (
    <div className="page terms-page" id="top">
      <header className="terms-page-bar">
        <div className="container terms-page-bar-inner">
          <Link to="/" className="terms-page-home">
            <span className="nav-logo" style={{ width: 38, height: 38 }}>
              {site.logoSrc ? (
                <img src={site.logoSrc} alt="" width={18} height={18} />
              ) : (
                <LunaMark size={18} />
              )}
            </span>
            <span>{site.name}</span>
          </Link>
          <Link to="/" className="terms-page-back">
            ← Back to home
          </Link>
        </div>
      </header>
      <Terms standalone />
      <Footer />
      <div className="page-frame" aria-hidden />
    </div>
  )
}
