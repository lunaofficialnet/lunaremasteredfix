import { usePricing } from '../context/PricingContext.jsx'
import './price-label.css'

/**
 * Renders localized price + optional base-currency line (config prices stay in USD).
 */
export default function PriceLabel({
  amount,
  currency = 'USD',
  className = '',
  strongClassName = '',
  hintClassName = 'price-hint',
  as = 'div',
}) {
  const { formatPrice, checkoutNote, enabled } = usePricing()
  const price = formatPrice(amount, currency)
  const Tag = as

  return (
    <Tag className={`price-label ${className}`.trim()}>
      <strong className={strongClassName}>
        {price.approx && <span className="price-approx" aria-hidden>≈ </span>}
        {price.primary}
      </strong>
      {price.secondary && (
        <small className={hintClassName}>
          {price.secondary} {currency}
          {enabled && checkoutNote ? ` · ${checkoutNote}` : ''}
        </small>
      )}
    </Tag>
  )
}
