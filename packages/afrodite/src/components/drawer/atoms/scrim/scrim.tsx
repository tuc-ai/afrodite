'use client'

import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDrawer } from '../../hooks/context.drawer.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva(
  // `surface-canvas` is dark in both themes — the scrim needs no `dark:`.
  'absolute inset-0 bg-surface-canvas/60 transition-opacity motion-reduce:transition-none',
  {
    variants: {
      open: {
        true: 'opacity-100',
        false: 'opacity-0',
      },
    },
  },
)

export type DrawerScrimProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>

/** Fundo escurecido atrás do painel; o clique fecha (o teclado fecha pelo Escape do `Root`). */
export const DrawerScrim: FC<DrawerScrimProps> = ({ className, ...rest }) => {
  const { open, onClose } = useDrawer()

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: overlay click-to-close is paired with the Escape key handler
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard dismissal handled by the Escape listener
    <div {...rest} onClick={onClose} data-tag={tags.scrim} className={cn(variants({ open }), className)} />
  )
}
