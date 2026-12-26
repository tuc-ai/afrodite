'use client'

import type { FC, ReactNode } from 'react'
import * as Dialog from '../../../../dialog.tsx'
import { Button } from '../../../button/index.tsx'

export type AlertDialogCancelProps = {
  disabled?: boolean
  children: ReactNode
}

export const AlertDialogCancel: FC<AlertDialogCancelProps> = ({ children, disabled }) => (
  <Dialog.Close asChild>
    <Button.Root appearance="ghost" palette="neutral" disabled={disabled} fullWidth className="sm:w-auto">
      {children}
    </Button.Root>
  </Dialog.Close>
)
