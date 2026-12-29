import localFont from 'next/font/local'

/** Condensed headings for the homepage. Not used as a body face. */
export const condensed = localFont({
  src: './fonts/barlow-semi-condensed-700.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-display',
  adjustFontFallback: 'Arial',
})

/** Body face for the homepage. */
export const sans = localFont({
  src: './fonts/inter-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-body',
  adjustFontFallback: 'Arial',
})
