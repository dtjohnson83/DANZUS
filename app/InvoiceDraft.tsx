import styles from './au.module.css'

export function InvoiceDraft() {
  return (
    <figure className={styles.draftFigure}>
      <div className={styles.phone} aria-hidden="true">
        <div className={styles.phoneBar}>
          <span>8:05 AM</span>
          <span>5G · 62%</span>
        </div>
        <div className={styles.phoneHead}>
          <div className={styles.phoneBrand}>DANZUS BACK OFFICE</div>
          <span className={styles.ready}>DRAFT</span>
        </div>
        <div className={styles.draftCard}>
          <p className={styles.quoteMeta}>Sample · INV-221</p>
          <p className={styles.draftTo}>To Sam Walsh, Paddington</p>
          <p className={styles.draftBody}>
            Hi Sam, quick friendly reminder that INV-221 is now 7 days overdue. Reply if you need it sent through again.
          </p>
          <div className={styles.quoteActions}>
            <span className={styles.approve}>Approve</span>
            <span className={styles.edit}>Edit</span>
          </div>
        </div>
      </div>
      <figcaption className={styles.sampleNote}>
        Sample. Fictional names and invoice numbers.
      </figcaption>
    </figure>
  )
}
