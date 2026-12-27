'use client'

import type { ComponentProps, FC } from 'react'
import * as Dialog from '../../../../dialog.tsx'

export type AlertDialogPortalProps = ComponentProps<typeof Dialog.Portal>

export const AlertDialogPortal: FC<AlertDialogPortalProps> = ({ children, ...rest }) => (
  <Dialog.Portal {...rest}>{children}</Dialog.Portal>
)
