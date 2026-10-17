import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig.js'

const SESSION_KEY = 'luna_visit_notified'

export default function usePageVisitNotify() {
  const location = useLocation()
  const enabled = siteConfig.features?.visitNotify ?? false
  const endpoint = siteConfig.visitNotify?.endpoint || '/api/page-visit'

  useEffect(() => {
    if (!enabled) return
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(SESSION_KEY)) return

    sessionStorage.setItem(SESSION_KEY, '1')

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: location.pathname }),
      keepalive: true,
    }).catch(() => {
      sessionStorage.removeItem(SESSION_KEY)
    })
  }, [enabled, endpoint, location.pathname])
}
