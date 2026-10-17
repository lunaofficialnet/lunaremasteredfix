const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const LunaMark = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 15.5 12.5 4H20l-6.2 8.3H20L11.5 20H4l6.2-8.2H4Z" fill="url(#lm)" />
    <defs>
      <linearGradient id="lm" x1="4" y1="4" x2="20" y2="20">
        <stop stopColor="#ffffff" />
        <stop offset="1" stopColor="#cdbdff" />
      </linearGradient>
    </defs>
  </svg>
)

export const XIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
  </svg>
)

export const RedditIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12.1a2.2 2.2 0 0 0-3.7-1.6 10.8 10.8 0 0 0-5.8-1.8l1-4.6 3.2.7a1.6 1.6 0 1 0 .2-1l-3.6-.8a.5.5 0 0 0-.6.4l-1.1 5.3a10.9 10.9 0 0 0-5.9 1.8 2.2 2.2 0 1 0-2.4 3.6 4.3 4.3 0 0 0 0 .6c0 3.3 3.8 6 8.6 6s8.6-2.7 8.6-6v-.6A2.2 2.2 0 0 0 22 12.1ZM7.3 13.7a1.6 1.6 0 1 1 1.6 1.6 1.6 1.6 0 0 1-1.6-1.6Zm9 4.2a5.8 5.8 0 0 1-4.3 1.3 5.8 5.8 0 0 1-4.3-1.3.4.4 0 0 1 .6-.6 4.9 4.9 0 0 0 3.7 1 4.9 4.9 0 0 0 3.7-1 .4.4 0 1 1 .6.6Zm-.3-2.6a1.6 1.6 0 1 1 1.6-1.6 1.6 1.6 0 0 1-1.6 1.6Z" />
  </svg>
)

export const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
  </svg>
)

export const Bolt = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  </svg>
)

export const Database = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="12" cy="5.5" rx="8" ry="3" />
    <path d="M4 8.5v3.5c0 1.7 3.6 3 8 3s8-1.3 8-3V8.5c-1.6 1.3-4.7 2-8 2s-6.4-.7-8-2Z" />
    <path d="M4 15v3.5c0 1.7 3.6 3 8 3s8-1.3 8-3V15c-1.6 1.3-4.7 2-8 2s-6.4-.7-8-2Z" />
  </svg>
)

export const Chevron = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 9h12l-6 7z" />
  </svg>
)

export const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.2}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const Scan = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.4}>
    <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
  </svg>
)

export const ChartIcon = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M3 3v18h18M7 15l4-5 3 3 5-7" />
  </svg>
)
export const RefreshIcon = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" />
  </svg>
)
export const FilterIcon = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M4 7h16M7 12h10M10 17h4" />
  </svg>
)

export const EthIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="m12 2 6 10-6 3.6L6 12l6-10Z" opacity=".9" />
    <path d="m12 16.8 6-3.6-6 8.8-6-8.8 6 3.6Z" opacity=".65" />
  </svg>
)

export const SolIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 5h15l-3 3H3l3-3Zm0 11h15l-3 3H3l3-3Zm12-5.5H3l3 3h15l-3-3Z" />
  </svg>
)

export const NearIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17 3.5c-.6 0-1.1.3-1.4.8l-3.3 4.9a.4.4 0 0 0 .5.5l3.2-2.8a.2.2 0 0 1 .3.1v8.7a.2.2 0 0 1-.3.1L6.5 4.1A1.6 1.6 0 0 0 5.3 3.5H5A1.7 1.7 0 0 0 3.3 5.2v13.6A1.7 1.7 0 0 0 5 20.5c.6 0 1.1-.3 1.4-.8l3.3-4.9a.4.4 0 0 0-.5-.5L6 17.1a.2.2 0 0 1-.3-.1V8.3a.2.2 0 0 1 .3-.1l9.7 11.7a1.6 1.6 0 0 0 1.2.6h.3a1.7 1.7 0 0 0 1.7-1.7V5.2A1.7 1.7 0 0 0 17 3.5Z" />
  </svg>
)

export const PolygonIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
    <path d="M15.5 9 12 7 8.5 9v4L12 15l3.5-2V9Zm0 0L19 7l3.5 2v6L19 17l-3.5-2M8.5 15 5 17l-3.5-2V9L5 7l3.5 2" />
  </svg>
)

export const XrpIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M4 4h1.5c1.5 0 2.3.6 3.3 1.6L12 9l3.2-3.4c1-1 1.8-1.6 3.3-1.6H20M4 20h1.5c1.5 0 2.3-.6 3.3-1.6L12 15l3.2 3.4c1 1 1.8 1.6 3.3 1.6H20" />
  </svg>
)

export const BnbIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="m12 3 3 3-3 3-3-3 3-3Zm-6 6 3 3-3 3-3-3 3-3Zm12 0 3 3-3 3-3-3 3-3Zm-6 6 3 3-3 3-3-3 3-3Zm0-5 2 2-2 2-2-2 2-2Z" />
  </svg>
)

export const AvaxIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.1 3.6a1 1 0 0 1 1.8 0L21.4 19a1 1 0 0 1-.9 1.5h-4.2a1 1 0 0 1-.9-.5l-3.4-6-3.4 6a1 1 0 0 1-.9.5H3.5a1 1 0 0 1-.9-1.5L11.1 3.6Z" />
  </svg>
)

export const DotIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="12" cy="12" rx="4" ry="7" fill="none" stroke="currentColor" strokeWidth="3" />
  </svg>
)

export const CloseX = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.2}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const Tether = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 4h14v3.2h-5.2v2.2c3.5.2 6.1 1 6.1 1.9s-2.6 1.7-6.1 1.9V20h-3.6v-6.8C6.7 13 4.1 12.2 4.1 11.3s2.6-1.7 6.1-1.9V7.2H5V4Zm5.2 6.6c-2.5.2-4.2.6-4.2.9 0 .5 2.7.9 6 .9s6-.4 6-.9c0-.3-1.7-.7-4.2-.9v1.6a24 24 0 0 1-3.6 0v-1.6Z" />
  </svg>
)

export const Cube = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v0M4 7.5l8 4.5 8-4.5M12 12v9" />
  </svg>
)

export const Servers = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <rect x="3" y="4" width="18" height="7" rx="2" />
    <rect x="3" y="13" width="18" height="7" rx="2" />
    <path d="M7 7.5h.01M7 16.5h.01" />
  </svg>
)

export const Pulse = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="m7 14 3-3 2 2 5-5" />
  </svg>
)

export const Blocks = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <rect x="4" y="4" width="6" height="6" rx="1" />
    <rect x="4" y="13" width="6" height="6" rx="1" />
    <rect x="13" y="13" width="6" height="6" rx="1" />
  </svg>
)

export const Sparkle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 2c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7Z" />
    <path d="M18 13c.3 2.3 1.2 3.2 3.5 3.5-2.3.3-3.2 1.2-3.5 3.5-.3-2.3-1.2-3.2-3.5-3.5 2.3-.3 3.2-1.2 3.5-3.5Z" opacity=".7" />
  </svg>
)

export const Swap = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 5h10l-2-2h3l3 3-3 3h-3l2-2H7v4H5V5Zm14 14H9l2 2H8l-3-3 3-3h3l-2 2h8v-4h2v6Z" />
  </svg>
)

export const Compound = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.4}>
    <path d="M20 12a8 8 0 1 1-8-8M20 4l-7 7M15 4h5v5" />
  </svg>
)
