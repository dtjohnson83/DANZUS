import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#E4E2DC',
        color: '#141614',
        fontFamily: 'var(--font-plex-sans), system-ui, sans-serif',
        padding: '32px',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-barlow-condensed), sans-serif',
          fontSize: '96px',
          fontWeight: 900,
          textTransform: 'uppercase',
          letterSpacing: '0',
          wordSpacing: '0.18em',
          lineHeight: 1,
          marginBottom: '16px',
        }}
      >
        404
      </h1>
      <p style={{ color: '#555B56', fontSize: '16px' }}>Page not found.</p>
      <p style={{ marginTop: '24px' }}>
        <Link href="/" style={{ color: '#B85D2B', fontWeight: 700 }}>
          Return home
        </Link>
      </p>
      <p style={{ marginTop: '12px', lineHeight: 1.6 }}>
        <Link href="/missed-call-text-back">Missed call text back</Link>
        {' · '}
        <Link href="/quote-and-invoice-chasing">Quotes and invoice chasing</Link>
        {' · '}
        <Link href="/tradie-websites">Tradie websites</Link>
        {' · '}
        <Link href="/tradie-software-audit">Tradie software audit</Link>
      </p>
    </div>
  )
}
