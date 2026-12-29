import localFont from 'next/font/local'

/** Display face for leftover offer pages. Mapped to Barlow Condensed Bold. */
export const archivo = localFont({
  src: './fonts/barlow-condensed-700.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-display',
  adjustFontFallback: 'Arial',
})

/** Body face for leftover offer pages. Mapped to IBM Plex Sans. */
export const plexSans = localFont({
  src: './fonts/ibm-plex-sans-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-body',
  adjustFontFallback: 'Arial',
})
