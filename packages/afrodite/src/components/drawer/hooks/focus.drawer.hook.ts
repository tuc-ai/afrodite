'use client'

import { type RefObject, useEffect } from 'react'
import { isCovered } from '../../../top-layer.tsx'
import { FOCUSABLE_SELECTOR } from '../drawer.focus.ts'

/**
 * Foco, trava de rolagem, Escape e focus trap do `Drawer.Root` — os dois efeitos
 * do drawer monolítico, movidos sem mudança.
 */
export const useDrawerFocus = (
  open: boolean,
  onClose: () => void,
  panelRef: RefObject<HTMLDivElement | null>,
): void => {
  // Focus and scroll lock only on the open transition: remember the trigger, focus the panel, restore on close.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `panelRef` é um ref estável do `Drawer.Root`; a transição de `open` é o gatilho.
  useEffect(() => {
    if (!open) return

    const previousActive = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    panelRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previousActive?.focus()
    }
  }, [open])

  // biome-ignore lint/correctness/useExhaustiveDependencies: `panelRef` é um ref estável do `Drawer.Root`.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      // A dialog over the drawer owns the keyboard: Escape closes it and the drawer stays.
      if (isCovered(panelRef.current)) return
      if (e.key === 'Escape') {
        // An open dropdown inside the drawer (`Select`, `MultiSelect`) claims
        // Escape (`preventDefault`): the dropdown closes and the form stays.
        // `stopPropagation` would not be enough — in the app React listens on
        // `document` itself, the same node as this listener.
        if (e.defaultPrevented) return
        // The other way round: a dialog under the drawer must not close with it.
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (!first || !last) {
        e.preventDefault()
        return
      }
      const active = document.activeElement
      if (e.shiftKey) {
        if (active === first || active === panel || !panel.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])
}
