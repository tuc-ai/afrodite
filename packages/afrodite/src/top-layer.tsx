'use client'

import { type FC, type ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/** The modals on screen, in the order they opened. Everything outside the last one is inert: no click, no screen reader. */
const modals: HTMLDialogElement[] = []
const listeners = new Set<() => void>()

const emit = () => {
  for (const listener of listeners) listener()
}

export const enterTopLayer = (dialog: HTMLDialogElement): (() => void) => {
  modals.push(dialog)
  emit()
  return () => {
    const at = modals.indexOf(dialog)
    if (at < 0) return
    modals.splice(at, 1)
    emit()
  }
}

/** True when a modal opened over `element` and owns the keyboard. */
export const isCovered = (element: Element | null): boolean => {
  const top = modals.at(-1)
  return top !== undefined && !top.contains(element)
}

const LAYER = 'dialog, [popover]'

/**
 * A layer stays where it was written, so a form also contains the dialogs and panels opened from it. A listener that
 * asks "was this key pressed in my form?" needs this too: it is false for a key pressed in a layer over the form.
 */
export const isSameLayer = (a: Element, b: Element): boolean => a.closest(LAYER) === b.closest(LAYER)

const place = (host: HTMLElement) => {
  const parent: Element & { moveBefore?: (node: Node, before: Node | null) => void } =
    modals.at(-1) ?? document.body
  if (host.parentNode === parent) return
  // `moveBefore` keeps a running animation; without it the toast would enter again each time a modal opens or closes.
  if (host.isConnected && parent.moveBefore) parent.moveBefore(host, null)
  else parent.append(host)
}

/**
 * For what stays above everything, like a toast or a page loader: it lives in `<body>` and moves into the modal that is
 * open, where it can still be seen, clicked and announced. The React tree never remounts. Not rendered on the server.
 */
export const TopLayer: FC<{ children: ReactNode }> = ({ children }) => {
  const [host, setHost] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const element = document.createElement('div')
    element.style.display = 'contents'
    const follow = () => place(element)
    follow()
    listeners.add(follow)
    setHost(element)
    return () => {
      listeners.delete(follow)
      element.remove()
    }
  }, [])

  return host ? createPortal(children, host) : null
}
