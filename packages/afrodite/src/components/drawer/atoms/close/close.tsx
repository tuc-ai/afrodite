'use client'

import type { FC } from 'react'
import { X } from '../../../icon/index.tsx'
import { IconButton } from '../../../icon-button/index.tsx'
import { useDrawer } from '../../hooks/context.drawer.hook.tsx'

export type DrawerCloseProps = {
  label: string
}

/** Fechar do painel: chama o `onClose` do `Drawer.Root`. Delega ao `IconButton.Root`. */
export const DrawerClose: FC<DrawerCloseProps> = ({ label }) => {
  const { onClose } = useDrawer()

  return (
    <IconButton.Root onClick={onClose} label={label} appearance="ghost" palette="neutral" radius="full">
      <X className="size-6 text-content-muted" />
    </IconButton.Root>
  )
}
