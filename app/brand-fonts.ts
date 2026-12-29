import localFont from 'next/font/local'

/**
 * Site-wide faces. Files live in the repo so the production build does not
 * fetch Google Fonts.
 */
export const barlowCondensed = localFont({
  src: './fonts/barlow-condensed-700.woff2',
  weight: '700',
  display: 'swap',
  variable: '--font-barlow-condensed',
  adjustFontFallback: 'Arial',
})

export const plexSans = localFont({
  src: './fonts/ibm-plex-sans-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-plex-sans',
  adjustFontFallback: 'Arial',
})

export const plexMono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-mono-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  preload: false,
  variable: '--font-plex-mono',
  adjustFontFallback: 'Arial',
})
