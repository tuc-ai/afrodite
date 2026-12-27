'use client'

import type { FC, ReactNode } from 'react'
import * as Dialog from '../../../../dialog.tsx'

export type AlertDialogRootProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Ação em voo: o diálogo não fecha (Escape, clique fora, fechar) até ela terminar. */
  pending?: boolean
  onClosed?: () => void
  children: ReactNode
}

export const AlertDialogRoot: FC<AlertDialogRootProps> = ({
  children,
  open,
  onOpenChange,
  pending = false,
  onClosed,
}) => (
  <Dialog.Root
    open={open}
    onOpenChange={(nextOpen) => !pending && onOpenChange(nextOpen)}
    onClosed={onClosed}
  >
    {children}
  </Dialog.Root>
)
