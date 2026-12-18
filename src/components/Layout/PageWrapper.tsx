// src/components/Layout/PageWrapper.tsx
// Wraps every page. It is the single place for page enter/exit animations.
//
// ANIMATION HOOK (GSAP, later):
//   useLayoutEffect(() => {
//     // Respect users who prefer less motion:
//     // if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
//     const ctx = gsap.context(() => {
//       gsap.from('[data-animate="card"]', { y: 24, autoAlpha: 0, stagger: 0.08 })
//     }, ref) // `ref` scopes selectors to this page only
//     return () => ctx.revert() // cleanup on route change (important in React)
//   }, [])

import { ReactNode, useRef } from 'react'

interface PageWrapperProps {
  children: ReactNode
  className?: string
}

const PageWrapper = ({ children, className = '' }: PageWrapperProps) => {
  // `HTMLDivElement | null` because the ref is null until React mounts the div.
  const ref = useRef<HTMLDivElement | null>(null)

  return (
    <div ref={ref} className={`page ${className}`.trim()} data-animate='page'>
      {children}
    </div>
  )
}

export default PageWrapper