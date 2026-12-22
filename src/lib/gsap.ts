// src/lib/gsap.ts
// One place to import GSAP from, so setup happens exactly once.
//
//   import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
//
// useGSAP (from @gsap/react) is the React-friendly replacement for useEffect:
// it scopes selectors to a ref and automatically reverts/kills every tween it
// created when the component unmounts or React StrictMode re-runs effects.
// Install: npm install gsap @gsap/react
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

/** True when the visitor's OS asks for reduced motion. Animations check this. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, useGSAP }
