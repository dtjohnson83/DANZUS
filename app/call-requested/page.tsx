import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import legal from '../legal.module.css'
import { confirmationView } from '@/lib/call-request/copy'
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from '../site'

const TITLE = 'Request a call back | DANZUS Holdings LLC'
const DESCRIPTION = 'Confirmation for a DANZUS call-back request.'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/call-requested' },
  robots: { index: false, follow: false },
}

export default async function CallRequestedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const params = await searchParams
  const view = confirmationView(params.status)
  const toneClass = view.tone === 'ok' ? legal.notice : view.tone === 'problem' ? legal.problem : undefined

  return (
    <LegalPage kicker="DANZUS Holdings LLC" title="Request a call back">
      <p className={toneClass} role={view.tone === 'problem' ? 'alert' : 'status'}>
        {view.message}
      </p>
      <p>
        <Link href="/#about">Back to the form</Link>
      </p>
      <p>
        <a href={CONTACT_PHONE_TEL}>Call {CONTACT_PHONE_DISPLAY}</a>
      </p>
    </LegalPage>
  )
}
