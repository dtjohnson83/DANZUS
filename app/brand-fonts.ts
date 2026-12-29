import localFont from 'next/font/local'

/**
 * Site-wide faces. Files live in the repo so the production build does not
 * fetch Google Fonts. CSS variables stay the same as the live site.
 */
export const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '800 900',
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

export const saira = localFont({
  src: './fonts/saira-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-saira',
  adjustFontFallback: 'Arial',
})

export const hanken = localFont({
  src: [
    {
      path: './fonts/hanken-grotesk-latin.woff2',
      weight: '400 600',
      style: 'normal',
    },
    {
      path: './fonts/hanken-grotesk-latin-italic.woff2',
      weight: '400 600',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-hanken',
  adjustFontFallback: 'Arial',
})

export const plexMono = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-mono-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/ibm-plex-mono-700.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex-mono',
  adjustFontFallback: 'Arial',
})
