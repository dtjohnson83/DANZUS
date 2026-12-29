import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import legal from '../legal.module.css'
import { confirmationView } from '@/lib/call-request/copy'
import { CONTACT_EMAIL } from '../site'

const TITLE = 'Free check request | DANZUS Back Office'
const DESCRIPTION = 'Confirmation for a DANZUS Back Office free overdue invoice check.'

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
    <LegalPage kicker="DANZUS Back Office" title="Free check request">
      <p className={toneClass} role={view.tone === 'problem' ? 'alert' : 'status'}>
        {view.message}
      </p>
      <p>
        <Link href="/#demo">Back to the form</Link>
      </p>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  )
}
