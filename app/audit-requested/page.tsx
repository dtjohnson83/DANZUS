import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '../LegalPage'
import legal from '../legal.module.css'
import { auditConfirmationView } from '@/lib/audit-request/copy'
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from '../site'

const TITLE = 'Audit request | DANZUS Holdings LLC'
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
    <LegalPage kicker="DANZUS Holdings LLC" title="Request received">
      <p className={toneClass} role={view.tone === 'problem' ? 'alert' : 'status'}>
        {view.message}
      </p>
      <p>
        <Link href="/ai-visibility-audit">Free AI visibility audit</Link>
        {' · '}
        <Link href="/are-you-in-chatgpt">$199 report</Link>
        {' · '}
        <Link href="/google-business-profile-tune-up">Google Business Profile tune-up</Link>
      </p>
      <p>
        <a href={CONTACT_PHONE_TEL}>Call {CONTACT_PHONE_DISPLAY}</a>
      </p>
    </LegalPage>
  )
}
