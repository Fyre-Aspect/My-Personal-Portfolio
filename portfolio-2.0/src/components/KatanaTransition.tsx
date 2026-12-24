'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import styles from './KatanaTransition.module.css'

type Status = 'idle' | 'cover' | 'reveal'

// Match the panel animations in the stylesheet.
const COVER_MS = 430
const REVEAL_MS = 640
// If a route never commits, open the panels again instead of trapping the visitor.
const MAX_COVER_MS = 9000

/** Which 3D backdrop a page sits on. Home and Experiences each have their own;
    every other page shares the (sky) layout's. */
function sceneOf(pathname: string) {
  return pathname === '/' || pathname === '/activities' ? pathname : 'sky'
}

/**
 * A page-transition interstitial: vibrant dusk panels close over the screen, a
 * gyroscopic energy core spins up (rings orbiting a pulsing orb) while the next
 * page loads, then the panels part along a diagonal to reveal it. The route only
 * changes once the panels are shut, so the swap is never visible. It plays when
 * the 3D backdrop changes; pages on the same sky just fade between each other.
 */
export default function KatanaTransition({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>('idle')
  const statusRef = useRef<Status>('idle')
  const timers = useRef<number[]>([])
  const pathname = usePathname()
  const router = useRouter()

  statusRef.current = status

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current = []
  }, [])

  const after = useCallback((ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, ms)
    timers.current.push(t)
  }, [])

  const toReveal = useCallback(() => {
    setStatus('reveal')
    after(REVEAL_MS, () => setStatus('idle'))
  }, [after])

  const coverThen = useCallback(
    (navigate: () => void) => {
      if (statusRef.current !== 'idle') return
      clearTimers()
      setStatus('cover')
      after(COVER_MS, navigate)
      after(MAX_COVER_MS, toReveal)
    },
    [after, clearTimers, toReveal]
  )

  // When a real navigation commits (pathname changes mid-cover), reveal the
  // freshly painted page.
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (statusRef.current === 'cover') {
      clearTimers()
      toReveal()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Intercept internal link clicks that lead to a different backdrop.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      const target = anchor.getAttribute('target')
      if (!href || target === '_blank' || anchor.hasAttribute('download')) return
      if (!href.startsWith('/') || href.startsWith('//')) return
      const url = new URL(href, window.location.href)
      // Same page, a hash, or another page over the same sky.
      if (sceneOf(url.pathname) === sceneOf(window.location.pathname)) return
      // Next's <Link> stands down for prevented clicks but still runs its onClick.
      e.preventDefault()
      coverThen(() => router.push(href))
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [coverThen, router])

  useEffect(() => () => clearTimers(), [clearTimers])

  return (
    <>
      {children}

      <div
        className={`${styles.overlay} ${status !== 'idle' ? styles.active : ''} ${
          status === 'cover' ? styles.cover : ''
        } ${status === 'reveal' ? styles.reveal : ''}`}
        aria-hidden={status === 'idle'}
      >
        <div className={`${styles.half} ${styles.halfTop}`} />
        <div className={`${styles.half} ${styles.halfBottom}`} />

        <div className={styles.aura} aria-hidden="true" />

        {/* The loader: a gyroscopic energy core — rings orbit a pulsing orb on
            three axes while the next page loads, then it flares and clears. */}
        <div className={styles.loader} aria-hidden="true">
          <div className={styles.core}>
            <span className={`${styles.ring} ${styles.ring1}`} />
            <span className={`${styles.ring} ${styles.ring2}`} />
            <span className={`${styles.ring} ${styles.ring3}`} />
            <span className={styles.dot} />
            <span className={styles.orb} />
          </div>
        </div>
      </div>
    </>
  )
}
