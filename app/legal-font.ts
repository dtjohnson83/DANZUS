import localFont from 'next/font/local'

/** Inter for the legal pages. */
export const display = localFont({
  src: './fonts/inter-400.woff2',
  weight: '400',
  display: 'swap',
  preload: true,
  variable: '--font-display',
  adjustFontFallback: 'Arial',
})
