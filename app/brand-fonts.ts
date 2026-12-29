import localFont from 'next/font/local'

/**
 * Site-wide faces. Files live in the repo so the production build does not
 * fetch Google Fonts. Archivo is a variable face; CSS uses 800 and 900.
 */
export const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-archivo',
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
