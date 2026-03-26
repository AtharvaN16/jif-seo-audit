'use client'
import { useState, useEffect, useCallback } from 'react'

export function usePresentation(total: number) {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((n: number) => {
    if (n >= 0 && n < total) setCurrent(n)
  }, [total])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); next() }
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); prev() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [next, prev])

  return { current, total, goTo, next, prev }
}
