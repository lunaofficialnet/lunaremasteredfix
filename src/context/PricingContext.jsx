import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'

const PricingContext = createContext(null)

/** ISO 3166-1 alpha-2 → ISO 4217 (common storefront regions). */
const REGION_CURRENCY = {
  US: 'USD',
  GB: 'GBP',
  CA: 'CAD',
  AU: 'AUD',
  NZ: 'NZD',
  EU: 'EUR',
  DE: 'EUR',
  FR: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  NL: 'EUR',
  BE: 'EUR',
  AT: 'EUR',
  IE: 'EUR',
  PT: 'EUR',
  PL: 'PLN',
  SE: 'SEK',
  NO: 'NOK',
  DK: 'DKK',
  CH: 'CHF',
  JP: 'JPY',
  KR: 'KRW',
  IN: 'INR',
  BR: 'BRL',
  MX: 'MXN',
  SG: 'SGD',
  HK: 'HKD',
  AE: 'AED',
  SA: 'SAR',
  ZA: 'ZAR',
  TR: 'TRY',
  PH: 'PHP',
  ID: 'IDR',
  TH: 'THB',
  MY: 'MYR',
  VN: 'VND',
  RU: 'RUB',
  UA: 'UAH',
  CZ: 'CZK',
  HU: 'HUF',
  RO: 'RON',
}

function resolveDisplayCurrency(cfg) {
  const base = cfg.baseCurrency || 'USD'
  const supported = new Set(cfg.supportedCurrencies || [base])
  const locale =
    typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en-US'

  const fromConfig =
    cfg.currencyByLocale?.[locale] ||
    cfg.currencyByLocale?.[locale.split('-')[0]]

  if (fromConfig && supported.has(fromConfig)) return fromConfig

  try {
    const region = new Intl.Locale(locale).region
    const fromRegion =
      cfg.currencyByRegion?.[region] || REGION_CURRENCY[region]
    if (fromRegion && supported.has(fromRegion)) return fromRegion
  } catch {
    /* Intl.Locale unsupported */
  }

  return supported.has(base) ? base : [...supported][0] || base
}

function fractionDigits(amount) {
  if (amount < 0.01) return 4
  if (amount < 1) return 2
  if (amount < 10) return 2
  return Number.isInteger(amount) ? 0 : 2
}

function formatAmount(amount, currency, locale) {
  const loc = locale || (typeof navigator !== 'undefined' ? navigator.language : 'en-US')
  return new Intl.NumberFormat(loc, {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits(amount),
    maximumFractionDigits: fractionDigits(amount),
  }).format(amount)
}

export function PricingProvider({ children }) {
  const cfg = siteConfig.pricing || {}
  const enabled = cfg.enabled ?? false
  const baseCurrency = cfg.baseCurrency || 'USD'

  const [rates, setRates] = useState(() => ({
    ...cfg.exchangeRatesFromUsd,
    USD: 1,
  }))
  const [ratesReady, setRatesReady] = useState(!cfg.useLiveRates)

  const displayCurrency = useMemo(() => {
    if (!enabled) return baseCurrency
    return resolveDisplayCurrency(cfg)
  }, [enabled, cfg, baseCurrency])

  const locale = typeof navigator !== 'undefined' ? navigator.language : 'en-US'

  useEffect(() => {
    if (!enabled || !cfg.useLiveRates) return undefined

    const supported = (cfg.supportedCurrencies || [baseCurrency]).filter((c) => c !== baseCurrency)
    if (!supported.length) {
      setRatesReady(true)
      return undefined
    }

    const url =
      cfg.liveRatesUrl ||
      `https://api.frankfurter.app/latest?from=${baseCurrency}&to=${supported.join(',')}`

    let cancelled = false

    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.rates) return
        setRates((prev) => ({ ...prev, ...data.rates, [baseCurrency]: 1 }))
        setRatesReady(true)
      })
      .catch(() => {
        if (!cancelled) setRatesReady(true)
      })

    return () => {
      cancelled = true
    }
  }, [enabled, cfg.useLiveRates, cfg.liveRatesUrl, cfg.supportedCurrencies, baseCurrency])

  const value = useMemo(() => {
    const convert = (amount, fromCurrency = baseCurrency) => {
      const n = Number(amount)
      if (!Number.isFinite(n)) return 0
      if (!enabled || displayCurrency === fromCurrency) return n

      let inBase = n
      if (fromCurrency !== baseCurrency) {
        const fromRate = rates[fromCurrency]
        if (!fromRate) return n
        inBase = n / fromRate
      }

      if (displayCurrency === baseCurrency) return inBase
      const toRate = rates[displayCurrency]
      return toRate ? inBase * toRate : n
    }

    const formatPrice = (amount, fromCurrency = baseCurrency) => {
      const source = Number(amount)
      const converted = convert(source, fromCurrency)
      const showConverted = enabled && displayCurrency !== fromCurrency && ratesReady

      const primary = showConverted
        ? formatAmount(converted, displayCurrency, locale)
        : formatAmount(source, fromCurrency, locale)

      const secondary =
        showConverted && cfg.showUsdEquivalent !== false
          ? formatAmount(source, fromCurrency, locale)
          : null

      return {
        primary,
        secondary,
        currency: showConverted ? displayCurrency : fromCurrency,
        isConverted: showConverted,
        approx: showConverted && (cfg.showApproxPrefix ?? true),
      }
    }

    return {
      enabled,
      displayCurrency,
      ratesReady,
      checkoutNote: cfg.checkoutNote,
      formatPrice,
    }
  }, [enabled, displayCurrency, rates, ratesReady, locale, baseCurrency, cfg])

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>
}

export function usePricing() {
  const ctx = useContext(PricingContext)
  if (!ctx) {
    throw new Error('usePricing must be used within PricingProvider')
  }
  return ctx
}
