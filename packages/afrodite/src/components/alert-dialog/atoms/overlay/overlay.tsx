'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'fixed inset-0 z-70 bg-surface-canvas/65 backdrop-blur-[2px] transition-opacity duration-(--duration-fast) data-[state=closed]:opacity-0 data-[state=open]:opacity-100 motion-reduce:transition-none',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogOverlayProps = ComponentPropsWithoutRef<typeof Dialog.Overlay> &
  VariantProps<typeof variants>

/** Fundo escurecido atrás da confirmação. */
export const AlertDialogOverlay: FC<AlertDialogOverlayProps> = ({ className, variant, ...rest }) => (
  <Dialog.Overlay {...rest} data-tag={tags.overlay} className={cn(variants({ variant }), className)} />
)
