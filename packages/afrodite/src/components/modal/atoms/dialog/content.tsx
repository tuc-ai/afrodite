'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import * as Dialog from '../../../../dialog.tsx'
import { tags } from '../../props.ts'

const variants = cva(
  [
    'z-71 flex flex-col overflow-hidden text-content outline-none',
    'border border-border bg-(--surface-overlay) shadow-(--shadow-modal)',
    'transition-[opacity,scale,translate] duration-(--duration-slow) ease-out motion-reduce:transition-none',
  ],
  {
    variants: {
      position: {
        center: [
          'fixed top-1/2 left-1/2 max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl',
          'data-[state=open]:scale-100 data-[state=open]:opacity-100',
          'data-[state=closed]:scale-95 data-[state=closed]:opacity-0',
        ],
        right: [
          'fixed top-3 right-0 bottom-3 flex w-full max-w-136 flex-col rounded-l-xl border-r-0',
          'data-[state=open]:translate-x-0 data-[state=open]:opacity-100',
          'data-[state=closed]:translate-x-full data-[state=closed]:opacity-0',
        ],
      },
    },
    defaultVariants: { position: 'center' },
  },
)

export type ModalDialogContentProps = ComponentPropsWithoutRef<typeof Dialog.Content> &
  VariantProps<typeof variants>

/**
 * A casca NÃO rola — só o `Body` rola. Se a casca rolasse, `Header` e `Footer`
 * iriam embora junto com o conteúdo; e um rodapé `sticky` dentro de uma área com
 * padding não cobre esse padding, então o conteúdo passa por baixo dele e
 * aparece na faixa entre o rodapé e a borda. `Header`/`Footer` são `shrink-0`,
 * o `Body` é `flex-1 min-h-0` e fica com o overflow.
 */
export const ModalDialogContent: FC<ModalDialogContentProps> = ({
  children,
  className,
  position,
  ...rest
}) => (
  <Dialog.Content {...rest} data-tag={tags.dialog.content} className={cn(variants({ position }), className)}>
    <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
  </Dialog.Content>
)
