import type { ReactNode } from 'react'
import type { ToastTone } from './atoms/root/root.tsx'

export type ToastOptions = {
  message: ReactNode
  title?: ReactNode
  tone?: ToastTone
  /** Time on screen in ms. `0` keeps it until it is closed; errors stay by default. */
  duration?: number
  /** One action. It closes the toast after running. */
  action?: { label: string; onClick: () => void }
}

export type ToastEntry = ToastOptions & { id: number; tone: ToastTone; duration: number; closing: boolean }

let entries: readonly ToastEntry[] = []
let nextId = 1
const listeners = new Set<() => void>()

const set = (next: readonly ToastEntry[]) => {
  entries = next
  for (const listener of listeners) listener()
}

export const toastStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  get: () => entries,
  close: (id: number) => set(entries.map((entry) => (entry.id === id ? { ...entry, closing: true } : entry))),
  remove: (id: number) => set(entries.filter((entry) => entry.id !== id)),
}

/** Shows a message in the `Toast.Region` of the page. Returns the id, for `toast.dismiss`. */
export const toast = (options: ToastOptions): number => {
  const id = nextId++
  const tone = options.tone ?? 'info'
  const entry = {
    ...options,
    id,
    tone,
    duration: options.duration ?? (tone === 'danger' ? 0 : 6000),
    closing: false,
  }
  // Three at most: a fourth pushes the oldest out.
  set([...entries, entry].slice(-3))
  return id
}

toast.dismiss = toastStore.close
