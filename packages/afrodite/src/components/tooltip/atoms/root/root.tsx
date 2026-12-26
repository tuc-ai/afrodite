'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { cloneElement, type FC, isValidElement, type ReactNode, useId, useRef, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { type AnchorSide, useAnchoredPosition } from '../../../popover/index.tsx'
import { tags } from '../../props.ts'

/** Classes da bolha (não da âncora). */
const variants = cva('', {
  variants: {
    variant: {
      standard:
        'animate-layer-in pointer-events-none w-max max-w-xs rounded-xl bg-(--surface-overlay) px-3 py-2 text-left font-normal text-content text-xs leading-5 whitespace-normal shadow-(--shadow-overlay) ring-1 ring-border',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TooltipRootProps = VariantProps<typeof variants> & {
  /** Tooltip body — any node. */
  content: ReactNode
  children: ReactNode
  /** Preferred side. With no room, the tooltip flips on its own. */
  side?: AnchorSide
  /** Classes da bolha — mescladas às do `variant`. */
  className?: string
  anchorClassName?: string
}

export const TooltipRoot: FC<TooltipRootProps> = ({
  children,
  className,
  variant,
  content,
  side = 'top',
  anchorClassName,
}) => {
  const [open, setOpen] = useState(false)
  const anchorRef = useRef<HTMLSpanElement>(null)
  const { ref, style } = useAnchoredPosition({ open, anchorRef, side, align: 'center', gap: 6 })
  const id = useId()

  if (!content) return <>{children}</>

  const described = open ? { 'aria-describedby': id } : {}
  const cloneable = isValidElement(children)
  const trigger = cloneable ? cloneElement(children, described) : children

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover/focus only show the tooltip; the interactive content is the child
    <span
      ref={anchorRef}
      {...(cloneable ? {} : described)}
      data-tag={tags.anchor}
      className={cn('inline-flex', anchorClassName)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation()
        setOpen(false)
      }}
    >
      {trigger}

      {open ? (
        <span
          ref={ref}
          popover="manual"
          id={id}
          role="tooltip"
          style={style}
          data-tag={tags.bubble}
          className={cn(variants({ variant }), className)}
        >
          {content}
        </span>
      ) : null}
    </span>
  )
}
