'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-2 text-content-muted text-sm leading-6',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogDescriptionProps = ComponentPropsWithoutRef<typeof Dialog.Description> &
  VariantProps<typeof variants>

/** Consequência da ação — descreve o diálogo para a tecnologia assistiva. */
export const AlertDialogDescription: FC<AlertDialogDescriptionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <Dialog.Description {...rest} data-tag={tags.description} className={cn(variants({ variant }), className)}>
    {children}
  </Dialog.Description>
)
