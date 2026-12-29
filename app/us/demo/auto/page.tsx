import localFont from 'next/font/local'
import { SampleSite, demoMetadata } from '@/app/sample-sites/SampleSite'
import { TRADES } from '@/app/sample-sites/trades'

const display = localFont({
  src: '../../../fonts/oswald-500.woff2',
  weight: '500',
  display: 'swap',
  variable: '--font-display',
})

const body = localFont({
  src: '../../../fonts/ibm-plex-sans-latin.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-body',
})

const trade = TRADES[2]

export const metadata = demoMetadata(trade)

export default function Page() {
  return <SampleSite trade={trade} className={`${display.variable} ${body.variable}`} />
}
