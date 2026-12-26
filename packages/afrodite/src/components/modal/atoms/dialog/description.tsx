'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-1 text-content-muted text-sm leading-relaxed',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogDescriptionProps = ComponentPropsWithoutRef<typeof Dialog.Description> &
  VariantProps<typeof variants>

export const ModalDialogDescription: FC<ModalDialogDescriptionProps> = ({ className, variant, ...rest }) => (
  <Dialog.Description
    {...rest}
    data-tag={tags.dialog.description}
    className={cn(variants({ variant }), className)}
  />
)
