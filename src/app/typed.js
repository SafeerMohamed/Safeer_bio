'use client'

import { useEffect, useState } from 'react'

// Types out each phrase, pauses, deletes it and moves to the next one.
// Without JavaScript, or with reduced motion, the first phrase is shown as plain text.
export default function Typed({ words }) {
  const [state, setState] = useState({ index: 0, length: words[0].length, deleting: false })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const word = words[state.index]
    let delay = state.deleting ? 35 : 75
    if (!state.deleting && state.length === word.length) delay = 1900
    if (state.deleting && state.length === 0) delay = 350

    const timer = setTimeout(() => {
      setState((prev) => {
        const current = words[prev.index]
        if (!prev.deleting && prev.length === current.length) return { ...prev, deleting: true }
        if (prev.deleting && prev.length === 0) {
          return { index: (prev.index + 1) % words.length, length: 0, deleting: false }
        }
        return { ...prev, length: prev.length + (prev.deleting ? -1 : 1) }
      })
    }, delay)
    return () => clearTimeout(timer)
  }, [state, words])

  return (
    <span className="typed">
      {words[state.index].slice(0, state.length)}
      <i className="caret" aria-hidden="true" />
    </span>
  )
}
