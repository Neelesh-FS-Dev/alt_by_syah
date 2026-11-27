import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Smooth scroll is off for reduced motion, so native scrolling stays in charge.
let lenis: Lenis | null = null

export function startSmoothScroll(): () => void {
  if (reducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  // Lenis and ScrollTrigger share GSAP's ticker, so there is one animation loop.
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}
