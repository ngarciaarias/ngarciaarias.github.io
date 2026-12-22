// src/components/Logo/AnimatedLogo.tsx
// The logo as shown next to the About text: static until hovered (or tapped
// on touch screens), then it does a quick hop-and-wobble.
//
// It also carries data-logo-target. The intro (LogoLoader) looks for that
// attribute to know where to land.
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'
import Logo from './Logo'

interface AnimatedLogoProps {
  className?: string
  /** Accessible name, e.g. the person's name. */
  label?: string
}

const AnimatedLogo = ({ className = '', label }: AnimatedLogoProps) => {
  // `SVGSVGElement | null`: the ref is null until React mounts the <svg>.
  const svgRef = useRef<SVGSVGElement | null>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  // useGSAP gives us `contextSafe`: wrapping an event handler in it makes any
  // tween created inside get cleaned up automatically when the component unmounts.
  const { contextSafe } = useGSAP({ scope: svgRef })

  const wobble = contextSafe(() => {
    const svg = svgRef.current
    if (!svg || prefersReducedMotion()) return
    // Don't restart while a wobble is still playing (hover can fire repeatedly).
    if (tlRef.current?.isActive()) return

    const parts = (name: string) => Array.from(svg.querySelectorAll(`[data-logo="${name}"]`))
    const bursts = [...parts('burst-n'), ...parts('burst-g')]
    const letters = [...parts('letter-n'), ...parts('letter-g')]
    // Scale/rotate around each group's own centre, not the SVG's corner.
    gsap.set([...bursts, ...letters], { transformOrigin: '50% 50%' })

    tlRef.current = gsap
      .timeline()
      // 1) Bursts swell and tilt in opposite directions; letters hop up, N then G.
      .to(bursts, { scale: 1.07, rotation: (i: number) => (i === 0 ? -5 : 5), duration: 0.2, ease: 'power2.out' }, 0)
      .to(letters, { y: -18, duration: 0.18, ease: 'power2.out', stagger: 0.07 }, 0)
      // 2) Letters drop back with an elastic wobble; bursts spring back to rest.
      .to(letters, { y: 0, duration: 0.9, ease: 'elastic.out(1, 0.3)', stagger: 0.07 }, 0.18)
      .to(bursts, { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.35)' }, 0.2)
  })

  return (
    <Logo
      ref={svgRef}
      className={`animated-logo ${className}`.trim()}
      label={label}
      data-logo-target=''
      // Pointer events cover mouse, pen and touch; click is the tap fallback.
      onPointerEnter={wobble}
      onClick={wobble}
    />
  )
}

export default AnimatedLogo
