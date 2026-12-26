'use client'

import type { ComponentProps, FC } from 'react'
import { Modal } from '../../../modal/index.tsx'

export type FormDialogRootProps = Omit<ComponentProps<typeof Modal.Dialog.Root>, 'open' | 'onOpenChange'> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  pending?: boolean
}

/** `Modal.Dialog.Root` com a trava de `pending`: em voo, Esc e clique no overlay não fecham. */
export const FormDialogRoot: FC<FormDialogRootProps> = ({
  children,
  open,
  onOpenChange,
  pending = false,
  ...rest
}) => (
  <Modal.Dialog.Root {...rest} open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
    {children}
  </Modal.Dialog.Root>
)
