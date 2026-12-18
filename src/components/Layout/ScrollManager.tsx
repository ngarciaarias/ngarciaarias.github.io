// src/components/Layout/ScrollManager.tsx
// Handles scrolling on route changes. Renders nothing.
// (Separate from the template's ScrollToTop *button*, which is left untouched.)
//
// WHY: with HashRouter, "#skills" style links are read as routes, so nav links
// instead navigate to "/" and pass { scrollTo: 'skills' } as router state.
// This component then scrolls to that section once the page has rendered.

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

interface ScrollState {
  scrollTo?: string
}

const ScrollManager = () => {
  const location = useLocation()

  useEffect(() => {
    // location.state is typed `unknown`, so we narrow it to our shape.
    const target = (location.state as ScrollState | null)?.scrollTo
    const el = target ? document.getElementById(target) : null

    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0) // new page => start at the top
  }, [location])

  return null
}

export default ScrollManager