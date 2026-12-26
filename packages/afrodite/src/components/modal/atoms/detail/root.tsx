'use client'

import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'
import { ModalWindow } from '../window/window.ts'

export type ModalDetailRootProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  contentClassName?: string
  overlayClassName?: string
}

export const ModalDetailRoot: FC<ModalDetailRootProps> = ({
  children,
  open,
  onOpenChange,
  contentClassName,
  overlayClassName,
}) => {
  return (
    <ModalWindow.Root open={open} onOpenChange={onOpenChange}>
      <ModalWindow.Portal>
        <ModalWindow.Overlay
          className={cn(
            'fixed inset-0 z-70 bg-surface-canvas/60 backdrop-blur-sm transition-opacity duration-(--duration-slow) data-[state=closed]:opacity-0 data-[state=open]:opacity-100',
            overlayClassName,
          )}
        />

        <ModalWindow.Content
          data-tag={tags.detail.root}
          className={cn(
            'fixed inset-y-3 right-0 z-71 flex w-full max-w-xl flex-col overflow-hidden overlay text-content outline-none transition-[opacity,translate] duration-(--duration-slow) ease-out data-[state=open]:translate-x-0 data-[state=open]:opacity-100 data-[state=closed]:translate-x-full data-[state=closed]:opacity-0',
            contentClassName,
          )}
        >
          <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
        </ModalWindow.Content>
      </ModalWindow.Portal>
    </ModalWindow.Root>
  )
}
