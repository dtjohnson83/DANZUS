import './globals.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { barlowCondensed, plexMono, plexSans } from './brand-fonts'
import { ClickTracker } from './ClickTracker'
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/site-schema'

const SITE_URL = 'https://danzus.co'
const SITE_NAME = 'DANZUS Back Office'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: '%s · DANZUS Back Office',
  },
  description: HOME_DESCRIPTION,
  keywords: [
    'DANZUS Back Office',
    'Brisbane tradies',
    'South East Queensland',
    'overdue invoice follow-up',
    'tradie back office Brisbane',
  ],
  authors: [
    { name: 'Dan Johnson', url: 'https://www.linkedin.com/in/danjohnsondata' },
    { name: 'DANZUS Back Office', url: SITE_URL },
  ],
  creator: 'Dan Johnson',
  publisher: 'DANZUS Back Office',
  applicationName: SITE_NAME,
  category: 'business',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'DANZUS Back Office for Brisbane tradies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-home.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  other: {
    'geo.region': 'AU-QLD',
    'geo.placename': 'Brisbane, Queensland',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en-AU"
      className={`${barlowCondensed.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <ClickTracker />
      </body>
    </html>
  )
}
