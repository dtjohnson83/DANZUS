import localFont from 'next/font/local'

/** Body face for legal pages. Mapped to IBM Plex Sans. */
export const display = localFont({
  src: './fonts/ibm-plex-sans-latin.woff2',
  weight: '400 700',
  display: 'swap',
  preload: true,
  variable: '--font-display',
  adjustFontFallback: 'Arial',
})
