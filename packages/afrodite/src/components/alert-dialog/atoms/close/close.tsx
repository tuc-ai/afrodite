'use client'

import type { FC } from 'react'
import * as Dialog from '../../../../dialog.tsx'
import { X } from '../../../icon/index.tsx'
import { IconButton } from '../../../icon-button/index.tsx'

export type AlertDialogCloseProps = {
  label: string
  disabled?: boolean
}

/** Fechar (X) do topo. Delega ao `IconButton.Root` — sem `data-tag` próprio. */
export const AlertDialogClose: FC<AlertDialogCloseProps> = ({ label, disabled }) => (
  <Dialog.Close asChild>
    <IconButton.Root label={label} appearance="ghost" palette="neutral" size="sm" disabled={disabled}>
      <X className="size-5" aria-hidden="true" />
    </IconButton.Root>
  </Dialog.Close>
)
