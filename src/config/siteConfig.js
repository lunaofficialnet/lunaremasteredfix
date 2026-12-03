/**
 * ═══════════════════════════════════════════════════════════════
 *  LUNA — SITE CONFIGURATION
 *  Edit this file to customize the entire site without touching code.
 *  (Ported from the old Luna Raids config; same shape, adapted to
 *   the new design. Sections not yet wired are kept for future use.)
 * ═══════════════════════════════════════════════════════════════
 */
export const siteConfig = {
  site: {
    name: 'Luna Raids',
    tagline: 'Premium Discord Tools & Verified Tokens',
    description:
      'The most trusted source for Discord raid tools, fully verified tokens, and stacked accounts. Built for speed, reliability, and results.',
    logoText: 'LUNA',
    logoSrc: '/luna-logo.png',
  },

  /**
   * Theme colors. `season` picks the active palette below.
   * The new design is tuned to the `default` (purple) palette — the others
   * are kept so you can switch seasons later.
   */
  theme: {
    season: 'winter',
    colors: {
      default: {
        primary: '#8b5cf6',
        primaryLight: '#a78bfa',
        accent: '#c4b5fd',
        accentGlow: 'rgba(139, 92, 246, 0.35)',
        background: '#05060c',
        backgroundSecondary: '#0a0b14',
        surface: 'rgba(255, 255, 255, 0.04)',
        surfaceHover: 'rgba(255, 255, 255, 0.07)',
        text: '#ecebf3',
        textMuted: '#8d8ba0',
        border: 'rgba(255, 255, 255, 0.08)',
        success: '#4ade80',
        warning: '#fbbf24',
        error: '#f87171',
      },
      winter: {
        primary: '#60a5fa',
        primaryLight: '#93c5fd',
        accent: '#38bdf8',
        accentGlow: 'rgba(96, 165, 250, 0.4)',
        background: '#0c1222',
        backgroundSecondary: '#111827',
        surface: 'rgba(255, 255, 255, 0.05)',
        surfaceHover: 'rgba(255, 255, 255, 0.09)',
        text: '#f0f9ff',
        textMuted: '#94a3b8',
        border: 'rgba(148, 163, 184, 0.15)',
        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      halloween: {
        primary: '#f97316',
        primaryLight: '#ea580c',
        accent: '#a855f7',
        accentGlow: 'rgba(168, 85, 247, 0.4)',
        background: '#0a050a',
        backgroundSecondary: '#150a15',
        surface: 'rgba(255, 255, 255, 0.04)',
        surfaceHover: 'rgba(255, 255, 255, 0.08)',
        text: '#faf5ff',
        textMuted: '#c4b5fd',
        border: 'rgba(168, 85, 247, 0.15)',
        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444',
      },
    },
  },

  /**
   * Toggle whole sections on/off.
   * `validators`, `bento` and `featureGlobe` are the original crypto-staking
   * showcase sections — kept for their animations but off by default since
   * their copy is staking-specific. Flip to true to show them.
   */
  features: {
    hero: true,
    products: true,
    tokenShop: true,
    reviews: true,
    whyChooseUs: true,
    vcCrashPoints: true,
    status: true,
    terms: true,
    validators: false,
    bento: false,
    featureGlobe: false,
    animatedBackground: true,
    cursorSpotlight: false,
    /** Discord visit ping via /api/page-visit (Vercel serverless + local Vite middleware). */
    visitNotify: true,
  },

  visitNotify: {
    endpoint: '/api/page-visit',
  },

  /**
   * Hero performance — `liteMode: auto` eases animations on phones, small screens,
   * low-end CPUs, and when the user prefers reduced motion.
   * Set `liteMode: off` to force the full desktop animation set everywhere.
   */
  performance: {
    liteMode: 'auto',
    smoothScroll: true,
  },

  /**
   * Seasonal layer — active when theme.season matches (e.g. winter).
   * PNG paths live in public/season/winter/ (run scripts/process-winter-assets.py to rebuild).
   */
  seasons: {
    winter: {
      enabled: true,
      snow: {
        enabled: true,
        count: 85,
        maxCount: 110,
      },
      decorations: [
        {
          id: 'santa',
          section: 'hero',
          slot: 'santa',
          src: '/season/winter/santa.png',
          hideOnMobile: true,
          heroSantaSplit: true,
          splitAt: 0.52,
        },
        {
          id: 'star',
          section: 'hero',
          slot: 'star',
          src: '/season/winter/star.png',
          width: 56,
          opacity: 0.9,
        },
        {
          id: 'holly',
          section: 'hero',
          slot: 'holly-accent',
          src: '/season/winter/holly.png',
          width: 72,
          opacity: 0.85,
        },
        {
          id: 'candy',
          section: 'hero',
          slot: 'candy',
          src: '/season/winter/candy-cane.png',
          width: 64,
          opacity: 0.8,
          rotate: 12,
          hideOnMobile: true,
        },
        {
          id: 'gingerbread',
          section: 'reviews',
          slot: 'br',
          src: '/season/winter/gingerbread.png',
          width: 88,
          opacity: 0.65,
        },
        {
          id: 'footer-santa',
          section: 'footer',
          slot: 'footer-santa',
          src: '/season/winter/santa.png',
          hideOnMobile: true,
        },
        {
          id: 'lockup',
          section: 'hero',
          slot: 'center',
          src: '/season/winter/merry-christmas.png',
          width: 220,
          opacity: 0.22,
          hideOnMobile: true,
        },
      ],
    },
  },

  links: {
    login: 'https://panel.lunaraids.vip/#login',
    purchase: 'https://lunaraids.vip/purchase',
    discord: 'https://discord.gg/2EjgYFK5RA',
    support: 'https://discord.gg/2EjgYFK5RA',
    documentation: 'https://docs.lunaraids.vip',
  },

  /**
   * Sell.app embedded checkout — purchase buttons open the modal on-site.
   * Product IDs: sell.app dashboard → product → Embed Code.
   */
  sellApp: {
    enabled: true,
    storeId: '59669',
    darkMode: true,
    theme: '#8b5cf6',
    defaultProductId: '291374',
  },

  /**
   * Localized price labels — config prices stay in `baseCurrency` (Sell.app still charges USD).
   * Browser locale picks display currency; rates refresh from Frankfurter when `useLiveRates` is true.
   */
  pricing: {
    enabled: true,
    baseCurrency: 'USD',
    useLiveRates: true,
    showApproxPrefix: true,
    showUsdEquivalent: true,
    checkoutNote: 'Charged in USD at checkout',
    supportedCurrencies: [
      'USD',
      'EUR',
      'GBP',
      'CAD',
      'AUD',
      'NZD',
      'CHF',
      'SEK',
      'NOK',
      'DKK',
      'PLN',
      'JPY',
      'INR',
      'BRL',
      'MXN',
      'SGD',
    ],
    /** Fallback rates: 1 USD → X (used until live rates load, or if fetch fails). */
    exchangeRatesFromUsd: {
      EUR: 0.92,
      GBP: 0.79,
      CAD: 1.36,
      AUD: 1.53,
      NZD: 1.67,
      CHF: 0.88,
      SEK: 10.5,
      NOK: 10.8,
      DKK: 6.9,
      PLN: 4.0,
      JPY: 149,
      INR: 83,
      BRL: 5.0,
      MXN: 17.2,
      SGD: 1.34,
    },
    /** Optional overrides — e.g. { 'en-GB': 'GBP', 'de-DE': 'EUR' } */
    currencyByLocale: {},
    /** Optional overrides — e.g. { GB: 'GBP', DE: 'EUR' } */
    currencyByRegion: {},
  },

  purchaseAcknowledgement: {
    enabled: true,
    productIds: ['291374'],
    title: 'Before you purchase',
    message:
      'Refunds are not available after purchase due to the digital nature of our products. All sales are final, as stated in our Terms of Service.',
    termsLabel: 'Read Terms of Service',
    termsHref: '/terms',
    confirmLabel: 'I understand, continue',
    cancelLabel: 'Cancel',
  },

  /** Top navigation. `href` values pointing at #ids scroll to that section. */
  nav: {
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Products', href: '#products' },
      { label: 'Tokens', href: '#tokens' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Why Us', href: '#why' },
      { label: 'VC Points', href: '#vc-points' },
      { label: 'Status', href: '#status' },
    ],
    cta: { label: 'Login To LUNA', sublabel: 'Enter the Dashboard', href: 'https://panel.lunaraids.vip/#login' },
  },

  announcement: {
    enabled: false,
    message: 'LUNA Halloween SALE IS NOW ON!',
    href: '#products',
  },

  hero: {
    badge: { label: 'New', text: 'V10 Released' },
    headline: 'Everything You Need.\nEffortlessly Premium.',
    subheadline:
      'Discord tools, verified tokens, and exclusive stacked accounts — crafted with care, delivered instantly.',
    ctaPrimary: { label: 'Get Started', href: '#products', sellProductId: '291374' },
    ctaSecondary: { label: 'View Products', href: '#products' },
    /** The floating glass stat cards in the hero. */
    stats: {
      marketCap: { label: 'Orders Delivered', prefix: '', suffix: 'k+', from: 30, to: 50.2 },
      price: { label: 'Happy Customers', prefix: '', suffix: 'k', from: 8, to: 12.4 },
      rewards: { label: 'Avg. Delivery Time', prefix: '', suffix: 's', from: 10, to: 3.2 },
    },
  },

  /** Section headings used across the page. */
  sections: {
    products: {
      eyebrow: 'Our Products',
      title: 'Premium Tools,\nBuilt to Perform',
      subtitle: 'Hand-crafted Discord software, delivered instantly after checkout',
    },
    tokens: {
      eyebrow: 'Token Shop',
      title: 'Verified Tokens\nOn Demand',
      subtitle: 'Fresh, checked and ready — restocked around the clock',
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'Loved by\nThousands',
      subtitle: 'Real feedback from verified customers',
    },
    why: {
      eyebrow: 'Why Luna',
      title: 'Why Customers\nChoose Us',
      subtitle: 'Everything is engineered for speed, trust and results',
    },
    vcCrashPoints: {
      eyebrow: 'VC Crasher',
      title: 'Buy VC Crash Points',
      subtitle: 'Account credits for voice-channel crashes — no token spend, just points.',
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms of Service',
      subtitle: 'Please read these terms before using our products and services.',
    },
    status: {
      eyebrow: 'System Status',
      title: 'Service Status',
      subtitle: 'Live health for our tools, delivery, and checkout.',
    },
  },

  /**
   * Status page content — edit when something breaks or recovers.
   * overall: operational | degraded | outage | maintenance
   * service status: same values
   * issue state: investigating | identified | monitoring | resolved (resolved = hidden)
   * issue severity: info | minor | major | critical
   */
  status: {
    lastUpdated: '2026-10-17',
    overall: 'operational',
    overallMessage: '',
    showClearState: true,
    services: [
      { id: 'dashboard', name: 'LUNA Dashboard', status: 'operational' },
      { id: 'luna-raider', name: 'Luna Raider', status: 'operational' },
      { id: 'token-gen', name: 'Luna Token Generator', status: 'operational' },
      { id: 'token-shop', name: 'Token delivery', status: 'operational' },
      { id: 'checkout', name: 'Checkout & payments', status: 'operational' },
      { id: 'vc-crasher', name: 'VC Crasher', status: 'maintenance' },
    ],
    issues: [
      // Example — uncomment or copy when posting an incident:
      // {
      //   id: 'ev-restock',
      //   title: 'Email verified tokens temporarily unavailable',
      //   message: 'EV tokens are out of stock while we restock. FV delivery is unaffected.',
      //   severity: 'minor',
      //   state: 'monitoring',
      //   updatedAt: '2026-10-17',
      //   affectedServices: ['token-shop'],
      // },

     
    ],
  },

  /**
   * VC Crash Points — styled separately from products / token shop.
   * Points credit your LUNA account; each VC crash costs `costPerCrash` point(s).
   */
  vcCrashPoints: {
    enabled: true,
    /** Full-panel overlay — blocks tiers & checkout until you turn this off. */
    comingSoon: {
      enabled: true,
      title: 'Coming Soon',
      message: 'VC crash point packs are on the way. Check Discord for launch updates.',
    },
    buyCta: 'Buy Crash Points',
    steps: [
      { title: 'Buy a pack', text: 'Choose how many crash points you need' },
      { title: 'Credits land instantly', text: 'Balance updates on your LUNA account' },
      { title: 'Run VC Crasher', text: '1 point per crash — 0 tokens required' },
    ],
    explainer: {
      creditNote:
        'After checkout, points are added to your LUNA account balance. Open Luna Raider and use the VC Crasher — no tokens required.',
      featureName: 'VC Crasher',
      tokensRequired: 0,
      costPerCrash: 1,
      costLabel: '1 crash point per VC crash',
    },
    packs: [
      {
        id: 'vc-10',
        points: 10,
        price: 2.49,
        currency: 'USD',
        badge: 'Starter',
        buyHref: 'https://lunaraids.vip/purchase',
      },
      {
        id: 'vc-50',
        points: 50,
        price: 9.99,
        currency: 'USD',
        popular: true,
        buyHref: 'https://lunaraids.vip/purchase',
      },
      {
        id: 'vc-150',
        points: 150,
        price: 24.99,
        currency: 'USD',
        buyHref: 'https://lunaraids.vip/purchase',
      },
      {
        id: 'vc-500',
        points: 500,
        price: 69.99,
        currency: 'USD',
        badge: 'Best value',
        buyHref: 'https://lunaraids.vip/purchase',
      },
    ],
  },

  /**
   * Products shown in the purchase area.
   * `image` is the product photo rendered in the card (drop real files in /public).
   */
  products: [
    {
      id: 'luna-raider',
      title: 'LUNA RAIDER',
      description:
        'Our flagship Discord tool with guild joiner, captcha bypass, mass messaging, proxy checker, and voice options.',
      price: 10.99,
      currency: 'USD',
      status: 'online',
      badge: 'Best Seller',
      highlighted: true,
      image: '/products/lunaraids.png',
      sellProductId: '291374',
      buyHref: 'https://lunaraids.vip/purchase',
      features: [
        'Guild Joiner & Leaver',
        'Captcha Bypass',
        'Server Messaging',
        'Proxy Checker',
        'Voice Channel Options',
        'Hypesquad & Status Control',
        'Reaction Bypass',
        'Clean Modern UI',
      ],
    },
    {
      id: 'luna-gen',
      title: 'LUNA Token Generator',
      description:
        'Our Discord token generator with captcha solving, built-in or custom email, proxy support, and an easy-to-use interface.',
      price: 45,
      currency: 'USD',
      status: 'online',
      badge: 'New',
      highlighted: false,
      image: '/products/615_1x_shots_so.png',
      sellProductId: '382134',
      buyHref: 'https://lunaraids.vip/purchase',
      features: [
        'Built-in email API or your custom mail',
        'Integrated hCaptcha solving',
        'Phone verifier & FV tokens',
        'Custom saves & humanization',
        'Fingerprint spoofing',
        'HTTP & SOCKS5 proxy support',
        'User-friendly UI & easy setup',
        'Live logs with useful run details',
      ],
    },
  ],

  /**
   * Token cards. Set `outOfStock: true` to show an overlay and disable Buy Now.
   * `image` is the card photo (drop real files in /public).
   */
  tokenShop: [
    {
      id: 'fv-tokens',
      type: 'FV',
      title: 'Fully Verified',
      subtitle: 'Phone + Email Verified',
      description:
        'Premium accounts with both phone and email verification complete. Highest trust score and lowest ban rate.',
      price: 0.35,
      priceUnit: 'per token',
      currency: 'USD',
      outOfStock: true,
      outOfStockLabel: 'Out of Stock',
      outOfStockMessage: 'Restocking soon',
      badge: 'Premium',
      image: '/tokens/glasdiss.png',
      sellProductId: '367067',
      features: [
        'Phone Verified',
        'Email Verified',
        'Aged Accounts',
        'Low Ban Rate',
        'Instant Delivery',
        'Bulk Discounts Available',
      ],
    },
    {
      id: 'ev-tokens',
      type: 'EV',
      title: 'Email Verified',
      subtitle: 'Email Verified Tokens',
      description:
        'Reliable email-verified tokens perfect for everyday use. Great balance of price and quality.',
      price: 0.15,
      priceUnit: 'per token',
      currency: 'USD',
      outOfStock: true,
      outOfStockLabel: 'Out of Stock',
      outOfStockMessage: 'Restocking soon',
      image: '/tokens/glasdiss.png',
      buyHref: 'https://lunaraids.vip/purchase',
      features: [
        'Email Verified',
        'Fresh & Aged Options',
        'Bulk Pricing',
        'Instant Delivery',
        'Token Checker Included',
        '24/7 Restock',
      ],
    },
    {
      id: 'st-tokens',
      type: 'ST',
      title: 'Stacked Tokens',
      subtitle: 'Preserver Joined — Exclusive',
      description:
        'Our unique stacked token service. Accounts are pre-joined to the most popular Discord servers — ready to raid instantly without join delays.',
      price: 0.55,
      priceUnit: 'per token',
      currency: 'USD',
      outOfStock: true,
      outOfStockLabel: 'Out of Stock',
      outOfStockMessage: 'Restocking soon',
      badge: 'Exclusive',
      popular: true,
      image: '/tokens/glasdiss.png',
      sellProductId: '367068',
      buyHref: 'https://lunaraids.vip/purchase',
      features: [
        'Pre-Joined Top Servers',
        'Preserver Status Active',
        'Skip Join Cooldowns',
        'Fully Verified',
        'Hand-Picked Server List',
        'Updated Weekly',
      ],
    },
  ],

  reviews: [
    { id: 'r1', author: 'John Veach', rating: 5, text: 'The gui and the tool works well', date: '2025-11-14', verified: true },
    {
      id: 'r2',
      author: 'Vanessa',
      rating: 5,
      text: 'Absolutely incredible tool! By far the most efficient and powerful I\u2019ve ever used. Fast, easy to set up, and reliable every session. The support team is fantastic and I even received help directly from the director. 10/10 — highly recommended!',
      date: '2025-12-02',
      verified: true,
    },
    {
      id: 'r3',
      author: 'djawad',
      rating: 5,
      text: 'i just bought from them and the customer service was veeeery good thank you very much lunaraids',
      date: '2026-01-08',
      verified: true,
    },
    {
      id: 'r4',
      author: 'veri acct',
      rating: 4,
      text: 'Good purchase. Honestly didn\u2019t think it would work, but the owner and app are amazing. 5/5 from me.',
      date: '2026-02-19',
      verified: true,
    },
    {
      id: 'r5',
      author: 'Gijs',
      rating: 5,
      text: 'Its a really good tool to use! If u need anything u can dm them and they help u! W support and W tool!',
      date: '2026-03-05',
      verified: true,
    },
    {
      id: 'r6',
      author: 'Dante',
      rating: 5,
      text: 'Best Discord raider tool for a one-time purchase. Simple to use once you get over the learning curve, and the owner\u2019s customer support is some of the best I\u2019ve experienced.',
      date: '2026-04-11',
      verified: true,
    },
  ],

  whyChooseUs: [
    { id: 'w1', icon: '⚡', title: 'Lightning Fast Delivery', description: 'Automated delivery gets your products to you within seconds of purchase. No waiting, no hassle.' },
    { id: 'w2', icon: '🛡️', title: 'Verified Quality', description: 'Every token is checked before listing. Strict quality standards with regular restocks and ban monitoring.' },
    { id: 'w3', icon: '🔒', title: 'Secure & Private', description: 'Your data stays private. We never store payment details and all transactions are encrypted end-to-end.' },
    { id: 'w4', icon: '💬', title: '24/7 Discord Support', description: 'Our support team is always on Discord. Get help with setup, troubleshooting, or bulk orders anytime.' },
    { id: 'w5', icon: '🚀', title: 'Exclusive Stacked Tokens', description: 'The only provider offering pre-joined stacked tokens. Skip join delays and hit targets instantly.' },
    { id: 'w6', icon: '🔄', title: 'Regular Updates', description: 'Tools are updated constantly to stay ahead of Discord API changes. Updates ship to you automatically.' },
  ],

  /**
   * Terms of Service — synced from https://www.lunaraids.vip/terms
   */
  terms: {
    lastUpdated: '2025-06-01',
    sections: [
      {
        id: 't1',
        title: '1. Acceptance of Terms',
        content:
          'By accessing or using Luna Raids services, products, or website, you agree to be bound by these Terms of Service. If you do not agree to these terms, you must not use our services. We reserve the right to modify these terms at any time, and continued use constitutes acceptance of any changes.',
      },
      {
        id: 't2',
        title: '2. Products & Services',
        content:
          'Luna Raids provides digital products including software tools and Discord account tokens. All products are delivered digitally and are non-physical goods. Product descriptions, pricing, and availability are subject to change without notice. We strive to maintain accurate product information but do not guarantee that all descriptions are error-free.',
      },
      {
        id: 't3',
        title: '3. Account Responsibility',
        content:
          'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use. Luna Raids is not liable for any loss or damage arising from your failure to protect your account information.',
      },
      {
        id: 't4',
        title: '4. Acceptable Use',
        content:
          'Our products are intended for entertainment and educational purposes on servers you own or have explicit permission to use them on. You agree not to use our services for any unlawful purpose, to violate Discord Terms of Service, or to harm, harass, or disrupt other users or communities without authorization. Misuse of our products is solely your responsibility.',
      },
      {
        id: 't5',
        title: '5. Token Products',
        content:
          'Discord tokens sold through our shop are provided as-is. While we verify all tokens before delivery, we cannot guarantee indefinite account longevity as Discord may take action on accounts at their discretion. Token lifespan depends on usage patterns, proxies, and Discord enforcement. Bulk purchases may qualify for replacement policies as outlined at time of purchase.',
      },
      {
        id: 't6',
        title: '6. Refund Policy',
        content:
          'Due to the digital nature of our products, all sales are generally final. Refunds may be considered on a case-by-case basis for undelivered products or verified defective tokens within 24 hours of purchase. Software license refunds are not available after the product key has been revealed or downloaded.',
      },
      {
        id: 't7',
        title: '7. Intellectual Property',
        content:
          'All content, software, branding, and materials on this website are the property of Luna Raids and are protected by intellectual property laws. You may not copy, modify, distribute, or reverse-engineer our software without explicit written permission.',
      },
      {
        id: 't8',
        title: '8. Limitation of Liability',
        content:
          'Luna Raids shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our products or services. Our total liability shall not exceed the amount paid for the specific product in question. We do not guarantee uninterrupted or error-free service.',
      },
      {
        id: 't9',
        title: '9. Privacy',
        content:
          'We collect minimal personal information necessary to process orders and provide support. We do not sell your data to third parties. Payment processing is handled by secure third-party providers. For full details, contact our support team on Discord.',
      },
      {
        id: 't10',
        title: '10. Contact',
        content:
          'For questions about these Terms of Service, product support, or bulk orders, please reach out through our Discord server. We aim to respond to all inquiries within 24 hours.',
      },
    ],
  },

  footer: {
    note: 'Premium Discord tools & verified tokens.',
    socials: { x: '#', reddit: '#', github: '#', discord: 'https://discord.gg/2EjgYFK5RA' },
    links: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Discord Support', href: 'https://discord.gg/2EjgYFK5RA' },
    ],
  },
}

export default siteConfig
