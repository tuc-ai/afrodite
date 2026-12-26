'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDrawer } from '../../hooks/context.drawer.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        // `overlay` elevation: in the dark theme the surface rises instead of the shadow.
        // `modal` shadow because the panel sits on the scrim and has to lift off it.
        'absolute inset-y-3 right-0 flex w-full flex-col bg-(--surface-overlay) shadow-(--shadow-modal) outline-none',
        'border-border border-y border-l transition-transform duration-(--duration-slow) ease-out motion-reduce:transition-none',
        'sm:rounded-l-2xl',
        'sm:max-w-120 lg:max-w-180',
      ],
      custom: '',
    },
    open: {
      true: 'translate-x-0',
      false: 'translate-x-full',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerPanelProps = HTMLAttributes<HTMLDivElement> & Omit<VariantProps<typeof variants>, 'open'>

/** O diálogo em si: nomeado pelo `Drawer.Title` (`aria-labelledby`), focado ao abrir. */
export const DrawerPanel: FC<DrawerPanelProps> = ({ children, className, variant, ...rest }) => {
  const { open, titleId, panelRef } = useDrawer()

  return (
    <div
      {...rest}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-tag={tags.panel}
      className={cn(variants({ variant, open }), className)}
    >
      {children}
    </div>
  )
}
