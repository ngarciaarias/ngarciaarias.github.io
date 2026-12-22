// src/components/Logo/LogoLoader.tsx
// Intro: a full-screen overlay where the logo builds itself piece by piece,
// wobbles, then drops into its place beside the About text.
//
// WHEN IT PLAYS: once per page load, only if the visit started on the home
// page, and never for visitors who prefer reduced motion. Click or any key skips.
//
// HOW THE "FALL" WORKS: the overlay logo is measured against the real logo
// (the element marked data-logo-target) and tweened onto it with x / y / scale.
// The real logo is hidden (CSS class on <html>) until the instant they overlap,
// so the hand-off is seamless.
//
// NOTE: the overlay is position: fixed. If you later animate a transform on an
// ancestor (e.g. the page wrapper), fixed positioning inside it breaks. Animate
// the page's children instead, or render this overlay outside that wrapper.
import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import Logo from './Logo'
import './Logo.css'

// Module-level state = "once per page load", even though HomePage remounts
// every time the visitor navigates back to it.
const startedOnHome =
  typeof window !== 'undefined' && ['', '#', '#/'].includes(window.location.hash)
let introPlayed = false
const shouldPlayIntro = () => startedOnHome && !introPlayed && !prefersReducedMotion()

const HIDE_CLASS = 'logo-intro-active' // hides [data-logo-target] (see Logo.css)

const LogoLoader = () => {
  const [active, setActive] = useState<boolean>(shouldPlayIntro)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)
  const logoRef = useRef<SVGSVGElement | null>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const skipRef = useRef<() => void>(() => {})

  // Ends the intro. flushSync commits the removal immediately, so the overlay
  // disappears and the real logo appears in the very same frame.
  const finish = () => {
    introPlayed = true
    flushSync(() => setActive(false))
  }

  // Before the first paint: hide the real logo, lock scrolling, start at the top.
  // The cleanup undoes all three whenever the intro ends (or unmounts).
  useLayoutEffect(() => {
    if (!active) return undefined
    document.documentElement.classList.add(HIDE_CLASS)
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    return () => {
      document.documentElement.classList.remove(HIDE_CLASS)
      document.body.style.overflow = ''
    }
  }, [active])

  const { contextSafe } = useGSAP(
    () => {
      const svg = logoRef.current
      const bg = bgRef.current
      if (!active || !svg || !bg) return

      const parts = (name: string) => svg.querySelectorAll(`[data-logo="${name}"]`)
      const base = parts('base')
      const burstN = parts('burst-n')
      const letterN = parts('letter-n')
      const burstG = parts('burst-g')
      const letterG = parts('letter-g')

      // Starting poses (set before the first paint, so nothing flashes).
      gsap.set([base, burstN, letterN, burstG, letterG], { transformOrigin: '50% 50%', autoAlpha: 0 })
      gsap.set(base, { scale: 0.7 })
      gsap.set(burstN, { scale: 0, rotation: -30 })
      gsap.set(burstG, { scale: 0, rotation: 30 })
      gsap.set([letterN, letterG], { y: -140, scale: 0.7 })

      // Measure where the real logo is, once, when the fall begins.
      let landing: { dx: number; dy: number; scale: number } | null = null
      const measure = () => {
        if (landing) return landing
        const from = svg.getBoundingClientRect()
        const to = document.querySelector('[data-logo-target]')?.getBoundingClientRect()
        landing =
          to && to.width > 0
            ? {
                dx: to.left + to.width / 2 - (from.left + from.width / 2),
                dy: to.top + to.height / 2 - (from.top + from.height / 2),
                scale: to.width / from.width,
              }
            : { dx: 0, dy: 0, scale: 0.4 } // no target found: just shrink in place
        return landing
      }

      const tl = gsap.timeline({ onComplete: finish })
      tlRef.current = tl
      tl
        // Build the logo, piece by piece.
        .to(base, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 0.1)
        .to(burstN, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2.2)' }, 0.35)
        .to(letterN, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'bounce.out' }, 0.7)
        .to(burstG, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2.2)' }, 1.0)
        .to(letterG, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'bounce.out' }, 1.35)
        // A little wobble (4 half-swings, ends at 0 degrees).
        .to(svg, { rotation: 5, duration: 0.09, repeat: 3, yoyo: true, ease: 'sine.inOut' }, '+=0.2')
        // The fall: sideways + scale ease in/out; vertical uses a bounce for the "drop".
        .addLabel('fall', '+=0.15')
        .to(svg, { x: () => measure().dx, scale: () => measure().scale, duration: 0.9, ease: 'power2.inOut' }, 'fall')
        .to(svg, { y: () => measure().dy, duration: 0.9, ease: 'bounce.out' }, 'fall')
        // The solid background fades out while the logo is landing.
        .to(bg, { autoAlpha: 0, duration: 0.5, ease: 'power1.inOut' }, 'fall+=0.25')
    },
    { dependencies: [active], scope: overlayRef }
  )

  // Skip: reveal the real logo now and fade the overlay out quickly.
  skipRef.current = contextSafe(() => {
    if (!tlRef.current) return
    tlRef.current.kill()
    tlRef.current = null
    document.documentElement.classList.remove(HIDE_CLASS)
    gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.3, onComplete: finish })
  })

  // Key press skips; a failsafe timer guarantees the overlay can never get stuck.
  useLayoutEffect(() => {
    if (!active) return undefined
    const onKey = () => skipRef.current()
    window.addEventListener('keydown', onKey)
    const failsafe = window.setTimeout(() => {
      tlRef.current?.kill()
      finish()
    }, 9000)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(failsafe)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  if (!active) return null

  return (
    <div
      ref={overlayRef}
      className='logo-loader'
      onClick={() => skipRef.current()}
      role='presentation'
      aria-hidden='true'
    >
      <div ref={bgRef} className='logo-loader__bg' />
      <Logo ref={logoRef} className='logo-loader__logo' />
    </div>
  )
}

export default LogoLoader
