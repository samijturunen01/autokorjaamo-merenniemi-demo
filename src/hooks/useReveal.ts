import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

/**
 * Brand reveals without vertical motion (Prompt §9): [data-reveal="photo"] photos settle in their
 * frame and regain colour, [data-reveal="rule"] speed lines draw, [data-reveal="wipe"] decorative
 * shapes wipe in. Text is never hidden. Without JS or with reduced motion everything is in its
 * final state. Positions come only from IntersectionObserver entries.
 */
export function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const all = () => document.querySelectorAll('[data-reveal]')
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      for (const el of all()) el.classList.add('is-in')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    for (const el of all()) if (!el.classList.contains('is-in')) observer.observe(el)
    return () => {
      observer.disconnect()
      for (const el of all()) el.classList.add('is-in')
    }
  }, [pathname])
}
