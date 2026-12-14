'use client'

import { useEffect } from 'react'

// Page-wide effects, all driven by CSS variables set on <html> or on the element:
//  - scroll progress bar            (--progress)
//  - active link in the nav         (data-active)
//  - cursor spotlight and card glow (--sx/--sy, --mx/--my) and hero tilt (--px/--py)
//  - fade-in of elements marked with `data-reveal`
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups = []

    // Scroll progress.
    let frame = 0
    const updateProgress = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress)
    }
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    cleanups.push(() => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })

    // Highlight the nav link of the section being read.
    const links = [...document.querySelectorAll('.nav nav a[href^="/#"]')]
    const sections = [...document.querySelectorAll('main section[id]')].filter((section) =>
      links.some((link) => link.getAttribute('href') === `/#${section.id}`),
    )
    if (sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            for (const link of links) {
              if (link.getAttribute('href') === `/#${entry.target.id}`) link.dataset.active = ''
              else delete link.dataset.active
            }
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      )
      sections.forEach((section) => sectionObserver.observe(section))
      cleanups.push(() => {
        sectionObserver.disconnect()
        links.forEach((link) => delete link.dataset.active)
      })
    }

    // Cursor effects, only for mouse users who have not asked for less motion.
    if (finePointer && !reduced) {
      const hero = document.querySelector('.hero-art')
      let tilted = null
      const onMove = (event) => {
        root.style.setProperty('--sx', `${event.clientX}px`)
        root.style.setProperty('--sy', `${event.clientY}px`)

        const card = event.target instanceof Element ? event.target.closest('.card') : null
        if (card) {
          const box = card.getBoundingClientRect()
          card.style.setProperty('--mx', `${event.clientX - box.left}px`)
          card.style.setProperty('--my', `${event.clientY - box.top}px`)
          card.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 9}deg`)
          card.style.setProperty('--rx', `${-((event.clientY - box.top) / box.height - 0.5) * 7}deg`)
        }
        if (tilted && tilted !== card) {
          tilted.style.setProperty('--rx', '0deg')
          tilted.style.setProperty('--ry', '0deg')
        }
        tilted = card

        if (hero) {
          hero.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
          hero.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
        }
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      cleanups.push(() => window.removeEventListener('pointermove', onMove))
    }

    // Scroll reveal.
    if (!reduced) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.dataset.reveal = 'in'
            revealObserver.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      for (const item of document.querySelectorAll('[data-reveal]')) {
        // Anything already on screen stays visible, so nothing flickers on load.
        if (item.getBoundingClientRect().top < window.innerHeight) item.dataset.reveal = 'in'
        else revealObserver.observe(item)
      }
      root.dataset.revealReady = 'true'
      cleanups.push(() => {
        revealObserver.disconnect()
        delete root.dataset.revealReady
      })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return <div className="progress" aria-hidden="true" />
}
