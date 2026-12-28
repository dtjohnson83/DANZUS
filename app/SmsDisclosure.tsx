import Link from 'next/link'
import styles from './home.module.css'

/** Shown next to the published business number. */
export function SmsDisclosure() {
  return (
    <p className={styles.smsNote}>
      If you tick the SMS consent box, we send at most one confirmation text about your demo request. Reply STOP to opt
      out. Reply HELP for help.{' '}
      <Link href="/privacy">Privacy</Link>
      {' · '}
      <Link href="/terms">SMS terms</Link>
    </p>
  )
}
