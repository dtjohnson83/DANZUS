import styles from './au.module.css'

/** Hard-cut rust block cursor. Use only in the header logo and the hero kicker. */
export function SpecCursor() {
  return <span className={styles.specCursor} aria-hidden="true" />
}
