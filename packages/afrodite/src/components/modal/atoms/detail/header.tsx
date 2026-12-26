'use client'

import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { X } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'
import { ModalWindow } from '../window/window.ts'

export type ModalDetailHeaderProps = {
  title: string
  description?: string
  closeLabel: string
}

export const ModalDetailHeader: FC<ModalDetailHeaderProps> = ({ title, description, closeLabel }) => (
  <header
    data-tag={tags.detail.header}
    className={cn(
      'flex shrink-0 justify-between gap-4 border-border border-b px-6 py-5',
      description ? 'items-start' : 'items-center',
    )}
  >
    <div className="min-w-0">
      <ModalWindow.Title className="font-semibold text-content text-lg">{title}</ModalWindow.Title>
      {description ? (
        <ModalWindow.Description className="mt-2 max-w-[52ch] text-content-muted text-sm leading-relaxed">
          {description}
        </ModalWindow.Description>
      ) : null}
    </div>

    <ModalWindow.Close
      aria-label={closeLabel}
      className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-content-muted transition-colors hover:bg-surface-hover hover:text-content"
    >
      <X className="size-4" aria-hidden="true" />
    </ModalWindow.Close>
  </header>
)
