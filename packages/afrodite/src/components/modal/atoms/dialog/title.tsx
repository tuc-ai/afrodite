'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-semibold text-content text-xl tracking-tight',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogTitleProps = ComponentPropsWithoutRef<typeof Dialog.Title> &
  VariantProps<typeof variants>

export const ModalDialogTitle: FC<ModalDialogTitleProps> = ({ className, variant, ...rest }) => (
  <Dialog.Title {...rest} data-tag={tags.dialog.title} className={cn(variants({ variant }), className)} />
)
