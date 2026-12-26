'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { X } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full',
        'border border-border bg-surface-raised text-content-muted',
        'transition-colors duration-(--duration-fast) hover:bg-surface-hover hover:text-content',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogCloseProps = ComponentPropsWithoutRef<typeof Dialog.Close> &
  VariantProps<typeof variants> & {
    iconClassName?: string
  }

/**
 * O nome acessível vem de fora (`aria-label`) — ícone sozinho não tem nome, e
 * `ui/` não escreve texto.
 */
export const ModalDialogClose: FC<ModalDialogCloseProps> = ({
  children,
  className,
  variant,
  iconClassName,
  ...rest
}) => (
  <Dialog.Close {...rest} data-tag={tags.dialog.close} className={cn(variants({ variant }), className)}>
    {children ?? <X className={cn('size-4', iconClassName)} aria-hidden="true" />}
  </Dialog.Close>
)
