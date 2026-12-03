import { useEffect } from 'react'
import Lenis from 'lenis'
import { siteConfig } from '../config/siteConfig.js'
import { applyTheme } from '../config/useTheme.js'
import Announcement from '../components/Announcement.jsx'
import Hero from '../components/Hero.jsx'
import Products from '../components/Products.jsx'
import TokenShop from '../components/TokenShop.jsx'
import Providers from '../components/Providers.jsx'
import Bento from '../components/Bento.jsx'
import Reviews from '../components/Reviews.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Features from '../components/Features.jsx'
import VcCrashPoints from '../components/VcCrashPoints.jsx'
import Status from '../components/Status.jsx'
import Footer from '../components/Footer.jsx'
import { usePerformance } from '../context/PerformanceContext.jsx'

export default function HomePage() {
  const { features } = siteConfig
  const { smoothScroll } = usePerformance()

  useEffect(() => {
    applyTheme()
    document.title = `${siteConfig.site.name} — ${siteConfig.site.tagline}`
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = id === 'top' ? document.body : document.getElementById(id)
      if (!el) return
      e.preventDefault()
      const top = el.getBoundingClientRect().top + window.scrollY + (id === 'top' ? 0 : -80)
      window.scrollTo({ top, behavior: 'smooth' })
    }

    if (!smoothScroll) {
      document.addEventListener('click', onClick)
      return () => document.removeEventListener('click', onClick)
    }

    const lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4) })
    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onClickLenis = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = id === 'top' ? document.body : document.getElementById(id)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el, { offset: id === 'top' ? 0 : -80 })
      }
    }
    document.addEventListener('click', onClickLenis)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      document.removeEventListener('click', onClickLenis)
    }
  }, [smoothScroll])

  return (
    <div className="page" id="top">
      <Announcement />
      {features.hero && <Hero />}
      {features.products && <Products />}
      {features.tokenShop && <TokenShop />}
      {features.validators && <Providers />}
      {features.bento && <Bento />}
      {features.reviews && <Reviews />}
      {features.whyChooseUs && <WhyChooseUs />}
      {features.featureGlobe && <Features />}
      {features.vcCrashPoints && <VcCrashPoints />}
      {features.status && <Status />}
      <Footer />
      <div className="page-frame" aria-hidden />
    </div>
  )
}
