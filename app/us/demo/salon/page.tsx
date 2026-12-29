import localFont from 'next/font/local'
import { SampleSite, demoMetadata } from '@/app/sample-sites/SampleSite'
import { TRADES } from '@/app/sample-sites/trades'

const display = localFont({
  src: '../../../fonts/cormorant-garamond-500-italic.woff2',
  weight: '500',
  style: 'italic',
  display: 'swap',
  variable: '--font-display',
})

const body = localFont({
  src: '../../../fonts/outfit-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-body',
})

const trade = TRADES[3]

export const metadata = demoMetadata(trade)

export default function Page() {
  return <SampleSite trade={trade} className={`${display.variable} ${body.variable}`} />
}
