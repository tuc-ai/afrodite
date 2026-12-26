'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type FC, type HTMLAttributes, useId, useRef } from 'react'
import { cn } from '../../../../cn.ts'
import { DrawerProvider } from '../../hooks/context.drawer.hook.tsx'
import { useDrawerFocus } from '../../hooks/focus.drawer.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'fixed inset-0 z-50',
      custom: '',
    },
    open: {
      true: '',
      false: 'pointer-events-none',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DrawerRootProps = HTMLAttributes<HTMLDivElement> &
  Omit<VariantProps<typeof variants>, 'open'> & {
    open: boolean
    onClose: () => void
  }

export const DrawerRoot: FC<DrawerRootProps> = ({ children, className, variant, open, onClose, ...rest }) => {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useDrawerFocus(open, onClose, panelRef)

  return (
    <DrawerProvider value={{ open, onClose, titleId, panelRef }}>
      {/* `inert` takes closed content out of tab order and the a11y tree, keeping the node for open/close transitions. */}
      <div
        {...rest}
        aria-hidden={!open}
        inert={!open}
        data-tag={tags.root}
        className={cn(variants({ variant, open }), className)}
      >
        {children}
      </div>
    </DrawerProvider>
  )
}
