import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig.js'

const SCRIPT_SRC = 'https://cdn.sell.app/embed/script.js'
const SCRIPT_FLAG = 'data-luna-sell-app'

export function refreshSellAppEmbed() {
  if (typeof window !== 'undefined' && typeof window.refreshCheckoutEmbed === 'function') {
    window.refreshCheckoutEmbed()
  }
}

export default function SellAppScript() {
  const sell = siteConfig.sellApp

  useEffect(() => {
    if (!sell?.enabled || !sell.storeId) return undefined

    const existing = document.querySelector(`script[${SCRIPT_FLAG}]`)
    if (existing) {
      refreshSellAppEmbed()
      return undefined
    }

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.type = 'module'
    script.setAttribute(SCRIPT_FLAG, 'true')
    script.addEventListener('load', refreshSellAppEmbed)
    document.body.appendChild(script)

    return () => {
      script.removeEventListener('load', refreshSellAppEmbed)
    }
  }, [sell?.enabled, sell?.storeId])

  return null
}
