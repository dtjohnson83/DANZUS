import styles from './au.module.css'

export function RealEstateDraft() {
  return (
    <figure className={styles.draftFigure}>
      <div className={styles.draftSheet}>
        <svg
          className={styles.ticketArt}
          viewBox="0 0 320 88"
          role="img"
          aria-label="Sample maintenance ticket drawing"
        >
          <rect x="1" y="1" width="318" height="86" fill="none" stroke="#1C352D" strokeWidth="1.5" />
          <rect x="12" y="14" width="18" height="18" fill="none" stroke="#1C352D" strokeWidth="1.5" />
          <path d="M16 23h10M21 18v10" fill="none" stroke="#1C352D" strokeWidth="1.5" />
          <path d="M42 20h168M42 32h120" fill="none" stroke="#1C352D" strokeWidth="1.5" />
          <path d="M12 50h296" fill="none" stroke="#1C352D" strokeWidth="1" />
          <path d="M12 64h210M12 76h148" fill="none" stroke="#1C352D" strokeWidth="1.5" />
          <rect x="248" y="58" width="60" height="18" fill="none" stroke="#A75527" strokeWidth="1.5" />
        </svg>
        <p className={styles.quoteMeta}>Sample · MT-104 · Maintenance</p>
        <p className={styles.draftTo}>To Riley Chen, North Lakes (sample tenant)</p>
        <p className={styles.draftBody}>
          Hi Riley, the plumber is booked for Thursday morning to look at the leaking kitchen tap. I will update you
          once we have a time. Sample draft only.
        </p>
        <div className={styles.quoteActions}>
          <span className={styles.approve}>Approve & send</span>
          <span className={styles.edit}>Edit</span>
        </div>
      </div>
      <figcaption className={styles.sampleNote}>Sample. Fictional names and details.</figcaption>
    </figure>
  )
}
