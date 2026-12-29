import Link from 'next/link'
import { SpecCursor } from './SpecCursor'
import styles from './au.module.css'

export function SiteBrand({ cursor = true }: { cursor?: boolean }) {
  return (
    <Link className={styles.brand} href="/" aria-label="DANZUS Back Office home">
      <span className={styles.specPlate}>
        <span className={styles.specPlateTop}>DANZUS</span>
        <span className={styles.specPlateBottom}>
          BACK OFFICE
          {cursor ? <SpecCursor /> : null}
        </span>
      </span>
    </Link>
  )
}
