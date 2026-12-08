'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import styles from './home.module.css'

const SPOT: Record<string, number> = { services: 1, reply: 2, alert: 3 }

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function smooth(from: number, to: number, value: number) {
  const t = clamp((value - from) / (to - from || 1))
  return t * t * (3 - 2 * t)
}

function isStack() {
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Desktop: pin the four beats and crossfade the next plate over the one
 * already on screen, so the change never opens onto the page background.
 * Narrow screens and reduced motion: the beats stack in normal flow.
 */
export function StoryTrack({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const node = trackRef.current
    if (!node) return
    const track: HTMLDivElement = node

    const beats = [...track.querySelectorAll<HTMLElement>('[data-beat]')]
    const count = beats.length
    if (count === 0) return

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrowQuery = window.matchMedia('(max-width: 767px)')
    const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)')

    let frame = 0
    let running = true
    let target = 0
    let shown = 0
    let px = 0
    let py = 0
    let aimX = 0
    let aimY = 0

    const range = () => Math.max(1, track.offsetHeight - window.innerHeight)
    const readTarget = () => clamp((window.scrollY - track.offsetTop) / range())
    const spotTop = (index: number) => track.offsetTop + range() * ((index + 0.42) * (1 / count))

    function clearPin() {
      beats.forEach((beat) => {
        beat.style.opacity = ''
        beat.style.visibility = ''
        beat.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
          layer.style.transform = ''
        })
        const copy = beat.querySelector<HTMLElement>('[data-copy]')
        if (copy) {
          copy.style.opacity = ''
          copy.style.transform = ''
          copy.removeAttribute('inert')
        }
        beat.querySelectorAll<HTMLElement>('[data-bubble]').forEach((bubble) => {
          bubble.style.opacity = ''
          bubble.style.transform = ''
        })
      })
    }

    function placeLayers(beat: HTMLElement, progress: number) {
      beat.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
        const depth = layer.dataset.depth
        const dx = Number(layer.dataset.dx || 0)
        const dy = Number(layer.dataset.dy || 0)
        let x = 0
        let y = 0
        let scale = 1
        if (depth === 'scene') {
          scale = 1 + 0.035 * progress
          x = px * 0.45
          y = py * 0.3
        } else if (depth === 'mid') {
          x = dx * progress * 0.55 - px * 0.8
          y = dy * progress * 0.55 - py * 0.6
          scale = 1 + 0.02 * progress
        } else {
          x = dx * progress * 0.7 - px * 1.15
          y = dy * progress * 0.7 - py * 0.9
          scale = 1 + 0.035 * progress
        }
        layer.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`
      })
    }

    function renderPin(progress: number) {
      const segment = 1 / count
      beats.forEach((beat, index) => {
        const start = index * segment
        const local = clamp((progress - start) / segment)
        const cover = index === 0 ? 1 : smooth(start - segment * 0.2, start + segment * 0.04, progress)
        beat.style.opacity = cover.toFixed(3)
        beat.style.visibility = cover > 0.02 ? 'visible' : 'hidden'
        placeLayers(beat, local)

        const copy = beat.querySelector<HTMLElement>('[data-copy]')
        if (!copy) return
        let opacity = 0
        if (progress >= start && progress < start + segment) {
          const fadeIn = index === 0 ? 1 : smooth(0.02, 0.18, local)
          const fadeOut = index === count - 1 ? 1 : 1 - smooth(0.8, 0.96, local)
          opacity = fadeIn * fadeOut
        }
        copy.style.opacity = opacity.toFixed(3)
        copy.style.transform = `translate3d(0, ${((1 - opacity) * 14).toFixed(1)}px, 0)`
        if (opacity < 0.45) copy.setAttribute('inert', '')
        else copy.removeAttribute('inert')
      })

      const reply = beats[2]
      if (!reply) return
      const local = clamp((progress - 2 * segment) / segment)
      const alive = progress >= 2 * segment && progress < 3 * segment
      reply.querySelectorAll<HTMLElement>('[data-bubble]').forEach((bubble) => {
        const step = Number(bubble.dataset.bubble || 1)
        const shownBubble = alive
          ? smooth(0.12 + step * 0.045, 0.22 + step * 0.045, local) * (1 - smooth(0.8, 0.96, local))
          : 0
        bubble.style.opacity = shownBubble.toFixed(3)
        bubble.style.transform = `translate3d(0, ${((1 - shownBubble) * 8).toFixed(1)}px, 0)`
      })
    }

    function stackParallax() {
      if (reduceQuery.matches) return
      const viewport = window.innerHeight
      beats.forEach((beat) => {
        const rect = beat.getBoundingClientRect()
        if (rect.bottom < -120 || rect.top > viewport + 120) return
        const center = (rect.top + rect.height / 2 - viewport / 2) / viewport
        beat.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
          const depth = layer.dataset.depth
          const amount = depth === 'near' ? 18 : depth === 'mid' ? 11 : 6
          layer.style.transform = `translate3d(0, ${(-center * amount).toFixed(1)}px, 0)`
        })
      })
    }

    function bandParallax() {
      const bands = document.querySelectorAll<HTMLElement>('[data-parallax]')
      const stackedBand = window.matchMedia('(max-width: 1100px)').matches
      if (reduceQuery.matches || stackedBand) {
        bands.forEach((band) => {
          band.style.transform = ''
        })
        return
      }
      const viewport = window.innerHeight
      bands.forEach((band) => {
        const parent = band.parentElement
        if (!parent) return
        const rect = parent.getBoundingClientRect()
        if (rect.bottom < -80 || rect.top > viewport + 80) return
        const center = (rect.top + rect.height / 2 - viewport / 2) / viewport
        const amount = Number(band.dataset.parallax || 0.16) * 64
        band.style.transform = `translate3d(0, ${(-center * amount).toFixed(1)}px, 0)`
      })
    }

    function tick() {
      if (!running || isStack()) {
        frame = 0
        return
      }
      target = readTarget()
      shown += (target - shown) * 0.18
      if (Math.abs(target - shown) < 0.0004) shown = target
      if (fineQuery.matches && !reduceQuery.matches) {
        px += (aimX - px) * 0.07
        py += (aimY - py) * 0.07
      } else {
        px = 0
        py = 0
        aimX = 0
        aimY = 0
      }
      renderPin(shown)
      frame = window.requestAnimationFrame(tick)
    }

    function startLoop() {
      if (frame || isStack()) return
      frame = window.requestAnimationFrame(tick)
    }

    function applyMode() {
      const stacked = isStack()
      track.dataset.mode = stacked ? 'stack' : 'pin'
      if (stacked) {
        if (frame) {
          window.cancelAnimationFrame(frame)
          frame = 0
        }
        clearPin()
        stackParallax()
      } else {
        shown = readTarget()
        target = shown
        renderPin(shown)
        startLoop()
      }
      bandParallax()
    }

    function onScroll() {
      if (isStack()) stackParallax()
      else target = readTarget()
      bandParallax()
      startLoop()
    }

    function onPointer(event: PointerEvent) {
      if (isStack() || !fineQuery.matches || reduceQuery.matches) return
      aimX = (event.clientX / window.innerWidth - 0.5) * 2
      aimY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    function onClick(event: MouseEvent) {
      if (isStack()) return
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]')
      if (!(link instanceof HTMLAnchorElement)) return
      const id = link.getAttribute('href')?.slice(1) ?? ''
      const index = SPOT[id]
      if (index == null) return
      event.preventDefault()
      const reduce = reduceQuery.matches
      const top = spotTop(index)
      history.pushState(null, '', `#${id}`)
      const root = document.documentElement
      const previous = root.style.scrollBehavior
      if (reduce) root.style.scrollBehavior = 'auto'
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
      if (reduce) root.style.scrollBehavior = previous
    }

    applyMode()
    if (!isStack() && location.hash) {
      const index = SPOT[location.hash.slice(1)]
      if (index != null) {
        const root = document.documentElement
        const previous = root.style.scrollBehavior
        root.style.scrollBehavior = 'auto'
        window.scrollTo({ top: spotTop(index), behavior: 'auto' })
        root.style.scrollBehavior = previous
        shown = readTarget()
        target = shown
        renderPin(shown)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', applyMode)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('click', onClick)
    reduceQuery.addEventListener('change', applyMode)
    narrowQuery.addEventListener('change', applyMode)

    return () => {
      running = false
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', applyMode)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('click', onClick)
      reduceQuery.removeEventListener('change', applyMode)
      narrowQuery.removeEventListener('change', applyMode)
    }
  }, [])

  return (
    <div ref={trackRef} className={styles.storyTrack} data-story-track>
      <div className={styles.storyStage} data-story-stage>
        {children}
      </div>
    </div>
  )
}
