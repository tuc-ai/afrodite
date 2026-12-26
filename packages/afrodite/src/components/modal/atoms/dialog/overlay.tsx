'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'fixed inset-0 z-70 bg-surface-canvas/60 backdrop-blur-[1px]',
        'transition-opacity duration-(--duration-slow) motion-reduce:transition-none',
        'data-[state=closed]:opacity-0 data-[state=open]:opacity-100',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogOverlayProps = ComponentPropsWithoutRef<typeof Dialog.Overlay> &
  VariantProps<typeof variants>

/** `surface-canvas` é escura nos dois temas — o véu não precisa de `dark:`. */
export const ModalDialogOverlay: FC<ModalDialogOverlayProps> = ({ className, variant, ...rest }) => (
  <Dialog.Overlay {...rest} data-tag={tags.dialog.overlay} className={cn(variants({ variant }), className)} />
)
