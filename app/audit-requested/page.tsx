import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import legal from '../legal.module.css'
import { auditConfirmationView } from '@/lib/audit-request/copy'
import { CONTACT_EMAIL } from '../site'

const TITLE = 'Audit request | DANZUS Back Office'
const DESCRIPTION = 'Confirmation for a DANZUS AI visibility audit, report, or Google Business Profile request.'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/audit-requested' },
  robots: { index: false, follow: false },
}

export default async function AuditRequestedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const params = await searchParams
  const view = auditConfirmationView(params.status)
  const toneClass = view.tone === 'ok' ? legal.notice : view.tone === 'problem' ? legal.problem : undefined

  return (
    <LegalPage kicker="DANZUS Back Office" title={view.heading}>
      <p className={toneClass} role={view.tone === 'problem' ? 'alert' : 'status'}>
        {view.message}
      </p>
      <p>
        <Link href="/">Back to DANZUS Back Office</Link>
      </p>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  )
}
