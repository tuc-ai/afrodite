'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-5 font-semibold text-2xl text-content leading-tight',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogTitleProps = ComponentPropsWithoutRef<typeof Dialog.Title> &
  VariantProps<typeof variants>

/** Rótulo da ação — nomeia o diálogo para a tecnologia assistiva. */
export const AlertDialogTitle: FC<AlertDialogTitleProps> = ({ children, className, variant, ...rest }) => (
  <Dialog.Title {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </Dialog.Title>
)
