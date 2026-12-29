import type { ReactNode } from 'react'
import styles from './au.module.css'

const GLYPHS: Record<string, readonly string[]> = {
  '>': ['10000', '01000', '00100', '00010', '00100', '01000', '10000'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
}

function glyphWidth(pixel: number, tracking: number) {
  return pixel * (5 + tracking)
}

function textWidth(text: string, pixel: number, tracking: number) {
  let width = 0
  for (const char of text) {
    width += char === ' ' ? pixel * 3 : glyphWidth(pixel, tracking)
  }
  return width - (text.endsWith(' ') ? 0 : pixel * tracking)
}

function PixelText({
  text,
  x,
  y,
  pixel,
  fill,
  tracking = 1,
  typed = false,
}: {
  text: string
  x: number
  y: number
  pixel: number
  fill: string
  tracking?: number
  typed?: boolean
}) {
  let cursor = x
  const glyphs = []

  for (const [index, char] of [...text].entries()) {
    if (char === ' ') {
      cursor += pixel * 3
      continue
    }

    const rows = GLYPHS[char]
    const rects: ReactNode[] = []
    rows.forEach((row, rowIndex) => {
      ;[...row].forEach((bit, colIndex) => {
        if (bit !== '1') return
        rects.push(
          <rect
            key={`${char}-${index}-${rowIndex}-${colIndex}`}
            x={cursor + colIndex * pixel}
            y={y + rowIndex * pixel}
            width={pixel}
            height={pixel}
            fill={fill}
          />,
        )
      })
    })

    glyphs.push(
      <g
        key={`${char}-${index}`}
        className={typed ? styles.crtGlyph : undefined}
        style={typed ? { animationDelay: `${180 + index * 70}ms` } : undefined}
      >
        {rects}
      </g>,
    )
    cursor += glyphWidth(pixel, tracking)
  }

  return <g>{glyphs}</g>
}

export function CrtMonitor() {
  const sorted = '>SORTED'
  const sortedPixel = 4
  const sortedTracking = 1
  const sortedWidth = textWidth(sorted, sortedPixel, sortedTracking)
  const sortedX = 210 - sortedWidth / 2 - 6
  const cursorX = sortedX + sortedWidth + 6

  const danzus = 'DANZUS'
  const danzusPixel = 5.5
  const danzusTracking = 1
  const danzusX = 210 - textWidth(danzus, danzusPixel, danzusTracking) / 2

  const office = 'BACK OFFICE'
  const officePixel = 3.2
  const officeTracking = 1.4
  const officeX = 210 - textWidth(office, officePixel, officeTracking) / 2

  return (
    <div className={styles.heroMonitor}>
      <svg
        viewBox="0 0 420 460"
        role="img"
        aria-label="DANZUS Back Office"
        className={styles.crtSvg}
      >
        <defs>
          <filter id="crtShadow" x="-8%" y="-6%" width="116%" height="118%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#141614" floodOpacity="0.16" />
          </filter>
        </defs>

        <g filter="url(#crtShadow)">
          <polygon
            points="86,16 334,16 372,58 48,58"
            fill="#E4E2DC"
            stroke="#141614"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect
            x="28"
            y="50"
            width="364"
            height="382"
            rx="28"
            fill="#E4E2DC"
            stroke="#141614"
            strokeWidth="2.4"
          />
          <rect
            x="29.5"
            y="51.5"
            width="361"
            height="379"
            rx="26.5"
            fill="none"
            stroke="#C8C5BD"
            strokeWidth="1"
          />
        </g>

        <rect x="58" y="82" width="304" height="278" rx="18" fill="#E4E2DC" stroke="#141614" strokeWidth="2.2" />
        <rect x="72" y="96" width="276" height="250" rx="12" fill="#D9D6CE" stroke="#141614" strokeWidth="1.8" />

        <path d="M78 112 V102 H88" fill="none" stroke="#141614" strokeWidth="1.6" />
        <path d="M342 112 V102 H332" fill="none" stroke="#141614" strokeWidth="1.6" />
        <path d="M78 330 V340 H88" fill="none" stroke="#141614" strokeWidth="1.6" />
        <path d="M342 330 V340 H332" fill="none" stroke="#141614" strokeWidth="1.6" />

        <clipPath id="crtScreen">
          <rect x="84" y="108" width="252" height="226" rx="8" />
        </clipPath>
        <rect x="84" y="108" width="252" height="226" rx="8" fill="#0E1411" />

        <g clipPath="url(#crtScreen)">
          <rect x="100" y="132" width="220" height="40" rx="2" fill="#42CD87" />
          <PixelText
            text={sorted}
            x={sortedX}
            y={140}
            pixel={sortedPixel}
            tracking={sortedTracking}
            fill="#0E1411"
            typed
          />
          <rect
            className={styles.crtCursor}
            x={cursorX}
            y={140}
            width={sortedPixel * 3}
            height={sortedPixel * 7}
            fill="#0E1411"
          />

          <PixelText text={danzus} x={danzusX} y={196} pixel={danzusPixel} tracking={danzusTracking} fill="#70D6A3" />
          <rect x="132" y="250" width="156" height="2" fill="#42CD87" />
          <PixelText
            text={office}
            x={officeX}
            y={268}
            pixel={officePixel}
            tracking={officeTracking}
            fill="#42CD87"
          />
        </g>

        <circle cx="78" cy="392" r="6" fill="#165B38" stroke="#141614" strokeWidth="1.4" />
        <rect x="292" y="386" width="58" height="12" rx="3" fill="#141614" />
      </svg>
    </div>
  )
}
