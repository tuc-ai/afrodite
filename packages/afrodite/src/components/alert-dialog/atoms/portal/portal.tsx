'use client'

import type { ComponentPropsWithoutRef, FC } from 'react'
import * as Dialog from '../../../../dialog.tsx'

export type AlertDialogPortalProps = ComponentPropsWithoutRef<typeof Dialog.Portal>

export const AlertDialogPortal: FC<AlertDialogPortalProps> = ({ children, ...rest }) => (
  <Dialog.Portal {...rest}>{children}</Dialog.Portal>
)
