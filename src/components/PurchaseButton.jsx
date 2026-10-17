import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'
import { refreshSellAppEmbed } from './SellAppScript.jsx'
import PurchaseAckModal from './PurchaseAckModal.jsx'

function ackStorageKey(productId) {
  return `luna_purchase_ack_${productId}`
}

export default function PurchaseButton({
  className,
  children,
  sellProductId,
  sellVariantId,
  quantity,
  disabled = false,
  href,
}) {
  const btnRef = useRef(null)
  const [ackOpen, setAckOpen] = useState(false)
  const [checkoutAfterAck, setCheckoutAfterAck] = useState(false)

  const sell = siteConfig.sellApp
  const ack = siteConfig.purchaseAcknowledgement
  const productId = sellProductId || sell?.defaultProductId
  const useSell = Boolean(sell?.enabled && sell?.storeId && productId && !disabled)

  const requiresAck =
    useSell &&
    ack?.enabled &&
    ack.productIds?.map(String).includes(String(productId))

  const [hasAcked, setHasAcked] = useState(() => {
    if (!requiresAck || typeof sessionStorage === 'undefined') return false
    return sessionStorage.getItem(ackStorageKey(productId)) === '1'
  })

  const embedActive = useSell && (!requiresAck || hasAcked)

  useEffect(() => {
    if (embedActive) refreshSellAppEmbed()
  }, [embedActive, productId, sellVariantId, quantity])

  useEffect(() => {
    if (!checkoutAfterAck || !embedActive) return undefined

    refreshSellAppEmbed()
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        btnRef.current?.click()
        setCheckoutAfterAck(false)
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [checkoutAfterAck, embedActive])

  useEffect(() => {
    const btn = btnRef.current
    if (!btn || !embedActive) return undefined

    const primeEmbed = () => refreshSellAppEmbed()
    btn.addEventListener('pointerdown', primeEmbed, true)
    return () => btn.removeEventListener('pointerdown', primeEmbed, true)
  }, [embedActive, productId])

  const openAck = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setAckOpen(true)
  }

  const handleConfirm = () => {
    sessionStorage.setItem(ackStorageKey(productId), '1')
    setHasAcked(true)
    setAckOpen(false)
    setCheckoutAfterAck(true)
  }

  if (!useSell) {
    const fallback = href || siteConfig.links.purchase
    return (
      <a className={className} href={disabled ? undefined : fallback} aria-disabled={disabled}>
        {children}
      </a>
    )
  }

  const sellAttrs = embedActive
    ? {
        'data-sell-store': sell.storeId,
        'data-sell-product': productId,
        ...(sell.darkMode ? { 'data-sell-darkmode': 'true' } : {}),
        ...(sell.theme ? { 'data-sell-theme': sell.theme } : {}),
        ...(sellVariantId ? { 'data-sell-variant': sellVariantId } : {}),
        ...(quantity != null ? { 'data-sell-quantity': String(quantity) } : {}),
      }
    : {}

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={className}
        disabled={disabled}
        {...sellAttrs}
        onClick={requiresAck && !hasAcked ? openAck : undefined}
      >
        {children}
      </button>
      {requiresAck && (
        <PurchaseAckModal
          open={ackOpen}
          title={ack.title}
          message={ack.message}
          termsLabel={ack.termsLabel}
          termsHref={ack.termsHref}
          confirmLabel={ack.confirmLabel}
          cancelLabel={ack.cancelLabel}
          onConfirm={handleConfirm}
          onClose={() => setAckOpen(false)}
        />
      )}
    </>
  )
}
