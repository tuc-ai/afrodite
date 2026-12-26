'use client'

import { type FC, useEffect, useState, useSyncExternalStore } from 'react'
import { type ToastEntry, toastStore } from '../../toast.store.ts'
import { ToastAction } from '../action/action.tsx'
import { ToastClose } from '../close/close.tsx'
import { ToastContent } from '../content/content.tsx'
import { ToastIcon } from '../icon/icon.tsx'
import { ToastItem } from '../item/item.tsx'
import { ToastMessage } from '../message/message.tsx'
import { TOAST_EXIT_MS, ToastRoot } from '../root/root.tsx'
import { ToastTitle } from '../title/title.tsx'
import { ToastViewport, type ToastViewportProps } from '../viewport/viewport.tsx'

const Entry: FC<{ entry: ToastEntry; closeLabel: string }> = ({ entry, closeLabel }) => {
  const [paused, setPaused] = useState(false)
  const { id, closing, duration } = entry

  useEffect(() => {
    if (closing) {
      const timer = setTimeout(() => toastStore.remove(id), TOAST_EXIT_MS)
      return () => clearTimeout(timer)
    }
    if (!duration || paused) return
    // ponytail: the timer restarts after a pause instead of resuming; keep the elapsed time if it bothers anyone.
    const timer = setTimeout(() => toastStore.close(id), duration)
    return () => clearTimeout(timer)
  }, [id, closing, duration, paused])

  return (
    <ToastRoot
      tone={entry.tone}
      state={closing ? 'closed' : 'open'}
      duration={duration || undefined}
      paused={paused}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ToastIcon tone={entry.tone} />
      <ToastContent>
        {entry.title ? <ToastTitle>{entry.title}</ToastTitle> : null}
        <ToastMessage>{entry.message}</ToastMessage>
        {entry.action ? (
          <ToastAction
            onClick={() => {
              entry.action?.onClick()
              toastStore.close(id)
            }}
          >
            {entry.action.label}
          </ToastAction>
        ) : null}
      </ToastContent>
      <ToastClose label={closeLabel} onClick={() => toastStore.close(id)} />
    </ToastRoot>
  )
}

export type ToastRegionProps = Omit<ToastViewportProps, 'children' | 'label'> & {
  /** Accessible name of the list, like "Notificações". */
  label: string
  closeLabel: string
}

/** One per page, near the end of `<body>`. It draws what `toast()` sends. */
export const ToastRegion: FC<ToastRegionProps> = ({
  closeLabel,
  label,
  placement = 'bottom-right',
  ...rest
}) => {
  const entries = useSyncExternalStore(toastStore.subscribe, toastStore.get, toastStore.get)

  return (
    // A landmark: whoever navigates by regions finds the notices.
    <section aria-label={label}>
      <ToastViewport placement={placement} label={label} {...rest}>
        {entries.map((entry) => (
          <ToastItem key={entry.id}>
            <Entry entry={entry} closeLabel={closeLabel} />
          </ToastItem>
        ))}
      </ToastViewport>
    </section>
  )
}
