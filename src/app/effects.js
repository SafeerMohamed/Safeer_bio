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
    const track = story ? story.querySelector('.story-track') : null
    const works = story ? [...story.querySelectorAll('.work')].sort((a, b) => a.dataset.k - b.dataset.k) : []
    const clamp01 = (value) => Math.min(Math.max(value, 0), 1)
    if (story && track && works.length && !reduced) root.dataset.storyReady = 'true'
    if (!reduced) root.dataset.pinReady = 'true'
    // Story progress is eased, so the cards and robots glide even when the wheel jumps.
    let storyTarget = 0
    let storyNow = null
    let gliding = false
    let glideFrame = 0
    // --sp is the progress through the pinned scene. Work cards appear one after another (--a, stays on);
    // on small screens they show one at a time instead (--c, --cy).
    const applyStory = (sp) => {
      const count = works.length
      const f = sp * count
      const step = Math.min(count - 1, Math.floor(f))
      story.style.setProperty('--sp', sp.toFixed(4))
      story.style.setProperty('--shown', String(Math.min(count, Math.max(0, Math.floor(f - 0.175) + 1))))
      story.dataset.side = step % 2 === 0 ? 'left' : 'right'
      if (story.dataset.step !== String(step)) {
        story.dataset.step = String(step)
        story.classList.remove('ping')
        void story.offsetWidth
        story.classList.add('ping')
      }
      works.forEach((work, k) => {
        let offset = f - (k + 0.5)
        if (k === 0 && offset < 0) offset = 0
        if (k === count - 1 && offset > 0) offset = 0
        work.style.setProperty('--a', clamp01((f - k) / 0.35).toFixed(3))
        work.style.setProperty('--c', clamp01((0.5 - Math.abs(offset)) / 0.16).toFixed(3))
        work.style.setProperty('--cy', (-offset * 120).toFixed(1))
        if (k === step) work.dataset.live = ''
        else delete work.dataset.live
      })
    }
    const glide = () => {
      storyNow += (storyTarget - storyNow) * 0.13
      if (Math.abs(storyTarget - storyNow) < 0.0004) storyNow = storyTarget
      applyStory(storyNow)
      if (storyNow !== storyTarget) glideFrame = requestAnimationFrame(glide)
      else gliding = false
    }
    // Other pinned sections: a turning drum (skills) and a sideways gallery (projects).
    // Each has a .pin-track; --pp is how far through it you are, eased so it glides.
    const pins = [...document.querySelectorAll('[data-pin]')].map((el) => ({
      el,
      kind: el.dataset.pin,
      track: el.querySelector('.pin-track'),
      rail: el.querySelector('.rail'),
      items: [...el.querySelectorAll('[data-item]')],
      now: null,
      target: 0,
    }))
    const applyPin = (pin, pp) => {
      const last = pin.items.length - 1
      const nearest = Math.round(pp * last)
      pin.el.style.setProperty('--pp', pp.toFixed(4))
      pin.el.style.setProperty('--shown', String(nearest + 1))
      if (pin.kind === 'drum') {
        pin.items.forEach((item, k) => {
          if (k === nearest) item.dataset.on = ''
          else delete item.dataset.on
        })
      } else if (pin.rail) {
        const view = pin.rail.parentElement
        pin.el.style.setProperty('--max', `${Math.max(0, pin.rail.scrollWidth - view.clientWidth)}px`)
        const middle = window.innerWidth / 2
        for (const item of pin.items) {
          const box = item.getBoundingClientRect()
          const d = Math.min(Math.max((box.left + box.width / 2 - middle) / (window.innerWidth * 0.6), -1), 1)
          item.style.setProperty('--d', d.toFixed(3))
          item.style.setProperty('--ad', Math.abs(d).toFixed(3))
        }
      }
    }
    let pinsGliding = false
    let pinsFrame = 0
    const glidePins = () => {
      let moving = false
      for (const pin of pins) {
        pin.now += (pin.target - pin.now) * 0.13
        if (Math.abs(pin.target - pin.now) < 0.0004) pin.now = pin.target
        else moving = true
        applyPin(pin, pin.now)
      }
      if (moving) pinsFrame = requestAnimationFrame(glidePins)
      else pinsGliding = false
    }
    // Education cards stack: the card under a newer one shrinks and dims (--k, 0 to 1).
    const stackCards = [...document.querySelectorAll('[data-stack]')]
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
      // The pinned About scene: only the target is stored here, glide() eases towards it.
      if (story && track && works.length) {
        const span = track.offsetHeight - window.innerHeight
        storyTarget = span > 0 ? clamp01(-track.getBoundingClientRect().top / span) : 0
        if (storyNow === null) storyNow = storyTarget
        if (!gliding) {
          gliding = true
          glideFrame = requestAnimationFrame(glide)
        }
      }
      for (const pin of pins) {
        const span = pin.track.offsetHeight - window.innerHeight
        pin.target = span > 0 ? clamp01(-pin.track.getBoundingClientRect().top / span) : 0
        if (pin.now === null) pin.now = pin.target
      }
      if (pins.length && !pinsGliding) {
        pinsGliding = true
        pinsFrame = requestAnimationFrame(glidePins)
      }
      stackCards.forEach((card, i) => {
        const next = stackCards[i + 1]
        if (!next) return
        const stuckAt = parseFloat(getComputedStyle(card).top) || 0
        const covered = 1 - (next.getBoundingClientRect().top - stuckAt) / card.offsetHeight
        card.style.setProperty('--k', clamp01(covered).toFixed(3))
      })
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
      delete root.dataset.pinReady
      cancelAnimationFrame(pinsFrame)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(glideFrame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })

    // Highlight the nav link of the section being read.
    const links = [...document.querySelectorAll('.nav a[href^="/#"]')]
    const dock = document.querySelector('.dock')
    // Slide the dock's highlight under the active link.
    const placePill = () => {
      if (!dock) return
      const active = dock.querySelector('a[data-active]')
      if (active) {
        dock.style.setProperty('--ix', `${active.offsetLeft}px`)
        dock.style.setProperty('--iw', `${active.offsetWidth}px`)
        dock.dataset.has = ''
      } else {
        delete dock.dataset.has
      }
    }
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
            placePill()
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      )
      sections.forEach((section) => sectionObserver.observe(section))
      window.addEventListener('resize', placePill)
      document.fonts?.ready.then(placePill)
      cleanups.push(() => {
        sectionObserver.disconnect()
        window.removeEventListener('resize', placePill)
        links.forEach((link) => delete link.dataset.active)
        if (dock) delete dock.dataset.has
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

      // The contact buttons lean towards the cursor.
      for (const button of document.querySelectorAll('.cta .button')) {
        const lean = (event) => {
          const box = button.getBoundingClientRect()
          button.style.setProperty('--bx', `${((event.clientX - box.left) / box.width - 0.5) * 14}px`)
          button.style.setProperty('--by', `${((event.clientY - box.top) / box.height - 0.5) * 10}px`)
        }
        const rest = () => {
          button.style.setProperty('--bx', '0px')
          button.style.setProperty('--by', '0px')
        }
        button.addEventListener('pointermove', lean)
        button.addEventListener('pointerleave', rest)
        cleanups.push(() => {
          button.removeEventListener('pointermove', lean)
          button.removeEventListener('pointerleave', rest)
        })
      }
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
