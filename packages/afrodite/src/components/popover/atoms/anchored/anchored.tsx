'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type ReactNode, type RefObject, useEffect } from 'react'
import { cn } from '../../../../cn.ts'
import { useAnchoredPosition } from '../../hooks/anchored-position.popover.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // `2rem` = the 16px margin on BOTH sides (see `VIEWPORT_MARGIN`): the width cap and the inset must agree, or a wide panel touches the edge.
      standard:
        'max-w-[calc(100vw-2rem)] overflow-auto overscroll-contain rounded-xl border border-border bg-(--surface-overlay) text-content shadow-(--shadow-overlay)',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type PopoverAnchoredProps = VariantProps<typeof variants> & {
  open: boolean
  /** Element the panel follows: usually the trigger's wrapper. */
  anchorRef: RefObject<HTMLElement | null>
  /** Click outside or `Escape`. */
  onDismiss: () => void
  /** Trigger edge the panel aligns to (default: left). */
  align?: 'left' | 'right'
  /** Side the panel opens on (default: bottom); flips when it does not fit. */
  side?: 'top' | 'bottom'
  /** Accessible name. With it the panel becomes `role="dialog"`. */
  label?: string
  className?: string
  /** Extra style: the width matched to the trigger, for example. Position and `maxHeight` belong to the panel. */
  style?: CSSProperties
  children: ReactNode
}

/**
 * Floating panel in the browser's top layer (`popover="manual"`): nothing clips it, no z-index, and it stays where
 * it was written, so it inherits the preset and the theme and keeps the reading and Tab order.
 */
export const PopoverAnchored: FC<PopoverAnchoredProps> = ({
  children,
  className,
  variant,
  open,
  anchorRef,
  onDismiss,
  align = 'left',
  side = 'bottom',
  label,
  style: styleProp,
}) => {
  const { ref, style, maxHeight } = useAnchoredPosition({
    open,
    anchorRef,
    side,
    align: align === 'right' ? 'end' : 'start',
  })

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (ref.current?.contains(target)) return
      if (anchorRef.current?.contains(target)) return
      onDismiss()
    }
    // Capture phase on `window`: Escape closes the panel and stops there, before a dialog around it sees the key.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      onDismiss()
    }

    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open, onDismiss, anchorRef, ref])

  // Closing with the focus inside would drop it on <body>: it goes back to what opened the panel.
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    const panel = ref.current
    return () => {
      const active = document.activeElement
      const inside = active === document.body || panel?.contains(active)
      if (inside && opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [open, ref])

  if (!open) return null

  // Accessible name and role travel together: `aria-label` without `role` names nothing.
  const dialogProps = label ? ({ role: 'dialog', 'aria-label': label } as const) : {}

  return (
    <div
      ref={ref}
      popover="manual"
      {...dialogProps}
      style={{ ...styleProp, ...style, maxHeight }}
      data-tag={tags.anchored}
      className={cn(variants({ variant }), className)}
    >
      {children}
    </div>
  )
}
