import styles from './au.module.css'

export function InvoiceDraft() {
  return (
    <figure className={styles.draftFigure}>
      <div className={styles.draftSheet}>
        <p className={styles.quoteMeta}>Sample · INV-221 · Sample amount A$1,840</p>
        <p className={styles.draftTo}>To Sam Walsh, Paddington (sample customer)</p>
        <p className={styles.draftBody}>
          Hi Sam, just a polite follow-up that INV-221 for A$1,840 is now 7 days overdue. Happy to send it through
          again if that helps. Sample draft only.
        </p>
        <div className={styles.quoteActions}>
          <span className={styles.approve}>Approve & send</span>
          <span className={styles.edit}>Edit</span>
        </div>
      </div>
      <figcaption className={styles.sampleNote}>Sample. Fictional names and amounts.</figcaption>
    </figure>
  )
}
