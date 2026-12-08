import { REPORT_CHECKS } from '@/lib/audit-request/copy'
import styles from './offer.module.css'

export function ReportChecks() {
  return (
    <section className={styles.block} id="checks" aria-labelledby="checks-title">
      <h2 id="checks-title">What the report checks</h2>
      <table className={styles.checks}>
        <caption className={styles.srOnly}>What the report checks, and what you see in the report</caption>
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">What you see</th>
          </tr>
        </thead>
        <tbody>
          {REPORT_CHECKS.map((row) => (
            <tr key={row.check}>
              <th scope="row">{row.check}</th>
              <td>{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
