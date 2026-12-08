'use client'

import { useEffect } from 'react'

// Fades in every element marked with `data-reveal` as it scrolls into view.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.dataset.reveal = 'in'
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    for (const item of document.querySelectorAll('[data-reveal]')) {
      // Anything already on screen stays visible, so nothing flickers on load.
      if (item.getBoundingClientRect().top < window.innerHeight) item.dataset.reveal = 'in'
      else observer.observe(item)
    }
    root.dataset.revealReady = 'true'

    return () => {
      observer.disconnect()
      delete root.dataset.revealReady
    }
  }, [])

  return null
}
