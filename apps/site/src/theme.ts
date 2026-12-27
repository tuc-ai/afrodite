'use client'

import { mar, presets } from 'afrodite/tokens'
import { useSyncExternalStore } from 'react'

type PresetName = (typeof presets)[number]['name']
type Origin = { clientX: number; clientY: number }

/** Runs before the first paint: the page is static, so the choice of the visitor only exists in the browser. */
export const themeScript = `(()=>{const h=document.documentElement,s=k=>{try{return localStorage.getItem(k)}catch{}};
const p=s('preset');if(${JSON.stringify(presets.map(({ name }) => name))}.includes(p))h.dataset.preset=p;
const t=s('theme');h.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches)})()`

const subscribe = (listener: () => void) => {
  const observer = new MutationObserver(listener)
  observer.observe(document.documentElement, { attributeFilter: ['class', 'data-preset'] })
  return () => observer.disconnect()
}

/** The preset the page is wearing. A first visit gets the sea, where the goddess was born. */
export const usePreset = () => {
  const name = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.preset,
    () => mar.name,
  )
  return presets.find((preset) => preset.name === name) ?? mar
}

export const useDark = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  )

const remember = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
}

/** The new theme arrives like a wave, from the point of the click. */
const reveal = (change: () => void, { clientX, clientY }: Origin) => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !document.startViewTransition) return change()
  // From the keyboard there is no point: it comes from the top.
  const [x, y] = clientX || clientY ? [clientX, clientY] : [innerWidth / 2, 0]
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(change).ready.then(
    () =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        {
          duration: 800,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      ),
    () => {},
  )
}

export const setPreset = (name: PresetName, origin: Origin) => {
  if (document.documentElement.dataset.preset === name) return
  reveal(() => {
    document.documentElement.dataset.preset = name
  }, origin)
  remember('preset', name)
}

export const toggleDark = (origin: Origin) => {
  const dark = !document.documentElement.classList.contains('dark')
  reveal(() => document.documentElement.classList.toggle('dark', dark), origin)
  remember('theme', dark ? 'dark' : 'light')
}
