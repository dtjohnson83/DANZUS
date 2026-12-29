import localFont from 'next/font/local'
import { SampleSite, demoMetadata } from '@/app/sample-sites/SampleSite'
import { TRADES } from '@/app/sample-sites/trades'

const display = localFont({
  src: '../../../fonts/fraunces-600.woff2',
  weight: '600',
  display: 'swap',
  variable: '--font-display',
})

const body = localFont({
  src: '../../../fonts/nunito-sans-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-body',
})

const trade = TRADES[1]

export const metadata = demoMetadata(trade)

export default function Page() {
  return <SampleSite trade={trade} className={`${display.variable} ${body.variable}`} />
}
