import Link from 'next/link'
import styles from './au.module.css'

export function SiteBrand() {
  return (
    <Link className={styles.brand} href="/" aria-label="DANZUS Back Office home">
      <span className={styles.brandText}>
        <span className={styles.brandName}>DANZUS BACK OFFICE</span>
        <span className={styles.brandPlace}>BRISBANE AND SEQ</span>
      </span>
    </Link>
  )
}
