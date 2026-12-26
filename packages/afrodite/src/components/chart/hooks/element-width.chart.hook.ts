'use client'

import { type RefObject, useEffect, useLayoutEffect, useState } from 'react'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Largura renderizada de um elemento, acompanhada por `ResizeObserver`.
 * `null` enquanto não mediu (servidor, primeiro paint, jsdom) — o consumidor
 * mantém o fallback estático até o número chegar.
 */
export function useElementWidth(ref: RefObject<HTMLElement | null>): number | null {
  const [width, setWidth] = useState<number | null>(null)

  useIsomorphicLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const measured = element.getBoundingClientRect().width
      setWidth(measured > 0 ? measured : null)
    }
    update()

    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return width
}
