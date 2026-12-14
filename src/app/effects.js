'use client'

import { useEffect } from 'react'

// Page-wide effects, all driven by CSS variables set on <html> or on the element:
//  - scroll progress bar            (--progress)
//  - active link in the nav         (data-active)
//  - cursor spotlight and card glow (--sx/--sy, --mx/--my) and hero tilt (--px/--py)
//  - fade-in of elements marked with `data-reveal`
//  - hero scroll parallax (--hp), per-element scroll progress (--p on [data-scroll]) and count-up numbers
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups = []

    // Scroll progress and scroll-linked animation values.
    const heroEl = document.querySelector('.hero')
    const scrollItems = [...document.querySelectorAll('[data-scroll]')]
    const story = document.querySelector('[data-story]')
    const panels = story ? [...story.querySelectorAll('.panel')] : []
    const clamp01 = (value) => Math.min(Math.max(value, 0), 1)
    if (story && !reduced) root.dataset.storyReady = 'true'
    let frame = 0
    const updateProgress = () => {
      frame = 0
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1) : 0)
      if (reduced) return
      // --hp: how far the hero has been scrolled away (0 to 1).
      if (heroEl) {
        const hp = Math.min(Math.max(window.scrollY / (heroEl.offsetHeight * 0.85), 0), 1)
        heroEl.style.setProperty('--hp', hp.toFixed(3))
      }
      // The pinned About story: --sp is the progress through it, and each panel fades in and out in turn.
      if (story && panels.length) {
        const total = story.offsetHeight - window.innerHeight
        const sp = total > 0 ? clamp01(-story.getBoundingClientRect().top / total) : 0
        const pos = sp * panels.length
        story.style.setProperty('--sp', sp.toFixed(3))
        story.dataset.step = String(Math.min(panels.length - 1, Math.floor(pos)))
        panels.forEach((panel, k) => {
          let offset = pos - (k + 0.5)
          if (k === 0 && offset < 0) offset = 0
          if (k === panels.length - 1 && offset > 0) offset = 0
          panel.style.setProperty('--a', clamp01((0.5 - Math.abs(offset)) / 0.16).toFixed(3))
          panel.style.setProperty('--ty', (-offset * 150).toFixed(1))
        })
      }
      // --p: progress of an element through the viewport (0 entering, 1 leaving).
      for (const item of scrollItems) {
        const box = item.getBoundingClientRect()
        const p = (window.innerHeight - box.top) / (window.innerHeight + box.height)
        item.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(3))
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress)
    }
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    cleanups.push(() => {
      delete root.dataset.storyReady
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
      const banner = document.querySelector('.banner')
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

        if (banner) {
          banner.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
          banner.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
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

    // Count the hero numbers up from zero.
    if (!reduced) {
      const frames = []
      for (const el of document.querySelectorAll('[data-count]')) {
        // Remember the real value, so a second run of this effect (React dev mode) still counts to it.
        el.dataset.final ??= el.textContent.trim()
        const match = /^(\d[\d,]*)(.*)$/.exec(el.dataset.final)
        if (!match) continue
        const target = Number(match[1].replace(/,/g, ''))
        const rest = match[2]
        const begin = performance.now() + 600
        const slot = frames.push(0) - 1
        const tick = (now) => {
          const t = Math.min(Math.max((now - begin) / 1500, 0), 1)
          el.textContent = `${Math.round(target * (1 - (1 - t) ** 3)).toLocaleString('en-US')}${rest}`
          if (t < 1) frames[slot] = requestAnimationFrame(tick)
        }
        el.textContent = `0${rest}`
        frames[slot] = requestAnimationFrame(tick)
      }
      cleanups.push(() => {
        frames.forEach(cancelAnimationFrame)
        for (const el of document.querySelectorAll('[data-count]')) if (el.dataset.final) el.textContent = el.dataset.final
      })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return <div className="progress" aria-hidden="true" />
}
