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
        // `max-h` + overflow: em tela baixa (celular deitado) a confirmação rola
        // inteira em vez de cortar as ações fora da viewport.
        'fixed top-1/2 left-1/2 z-71 max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain',
        'rounded-lg border border-border bg-(--surface-overlay) p-6 shadow-(--shadow-modal) outline-none',
        'transition-opacity duration-(--duration-fast) data-[state=closed]:opacity-0 data-[state=open]:opacity-100 motion-reduce:transition-none',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogContentProps = ComponentPropsWithoutRef<typeof Dialog.Content> &
  VariantProps<typeof variants>

export const AlertDialogContent: FC<AlertDialogContentProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <Dialog.Content {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </Dialog.Content>
)
