import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import { ABOUT_PEOPLE, type AboutPerson } from '@/lib/about-people'
import styles from './au.module.css'

function photoIsReady(photoFile: string) {
  return Boolean(photoFile) && existsSync(join(process.cwd(), 'public', photoFile))
}

function PersonPortrait({ person }: { person: AboutPerson }) {
  if (!person.plate && photoIsReady(person.photoFile)) {
    return (
      <div className={styles.aboutPhoto}>
        <Image
          src={person.photoSrc}
          alt={person.photoAlt}
          width={640}
          height={800}
          sizes="(max-width: 859px) 100vw, 280px"
        />
      </div>
    )
  }

  return (
    <div className={styles.aboutPlate} role="img" aria-label={person.photoAlt}>
      <span className={styles.aboutPlateTop}>DANZUS</span>
      <span className={styles.aboutMonogram} aria-hidden="true">
        {person.initials}
      </span>
      <span className={styles.aboutPlateBottom}>{person.plate ? 'LOCAL TEAM' : 'BACK OFFICE'}</span>
    </div>
  )
}

function PersonCard({ person }: { person: AboutPerson }) {
  return (
    <article className={person.plate ? `${styles.aboutCard} ${styles.aboutCardText}` : styles.aboutCard}>
      {person.plate ? null : <PersonPortrait person={person} />}
      <div className={styles.aboutCopy}>
        <p className={styles.aboutName}>{person.name}</p>
        <p className={styles.aboutRole}>{person.role}</p>
        {person.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {person.linkedinHref && person.linkedinLabel ? (
          <a
            className={styles.aboutLinkedin}
            href={person.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            data-track="outbound_click"
            data-track-label="LinkedIn"
          >
            {person.linkedinLabel}
          </a>
        ) : null}
      </div>
    </article>
  )
}

export function AboutPeople({ people = ABOUT_PEOPLE }: { people?: readonly AboutPerson[] }) {
  if (people.length === 0) return null

  return (
    <section className={`${styles.shell} ${styles.section}`} id="about" aria-labelledby="about-title">
      <p className={styles.label}>Who&apos;s behind it</p>
      <h2 id="about-title">Real people, not a call centre.</h2>
      <div className={styles.aboutList} data-count={people.length}>
        {people.map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
      </div>
    </section>
  )
}
