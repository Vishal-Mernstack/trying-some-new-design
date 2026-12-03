import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/** Content stays visible when the observer is unavailable or the visitor opts out. */
export function useScrollReveal(root: HTMLElement | null, reduced: boolean) {
  useEffect(() => {
    if (!root || reduced || !('IntersectionObserver' in window)) return
    const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal-state', 'visible')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    for (const element of elements) {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.setAttribute('data-reveal-state', 'waiting')
        observer.observe(element)
      }
    }
    // Navigating with the keyboard must never leave focus on an invisible card.
    const onFocus = (event: FocusEvent) => {
      const element = (event.target as HTMLElement | null)?.closest('[data-reveal]')
      if (element) {
        element.setAttribute('data-reveal-state', 'visible')
        observer.unobserve(element)
      }
    }
    root.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      root.removeEventListener('focusin', onFocus)
      elements.forEach(e => e.removeAttribute('data-reveal-state'))
    }
  }, [root, reduced])
}
