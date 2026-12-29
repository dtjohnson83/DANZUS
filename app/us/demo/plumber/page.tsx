import localFont from 'next/font/local'
import { SampleSite, demoMetadata } from '@/app/sample-sites/SampleSite'
import { TRADES } from '@/app/sample-sites/trades'

const display = localFont({
  src: '../../../fonts/source-serif-4-600.woff2',
  weight: '600',
  display: 'swap',
  variable: '--font-display',
})

const body = localFont({
  src: '../../../fonts/source-sans-3-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-body',
})

const trade = TRADES[0]

export const metadata = demoMetadata(trade)

export default function Page() {
  return <SampleSite trade={trade} className={`${display.variable} ${body.variable}`} />
}
