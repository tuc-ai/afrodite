'use client'

import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Modal } from '../../../modal/index.tsx'
import { FormDialogForm } from '../form/form.tsx'
import { FormDialogRoot } from '../root/root.tsx'

export type FormDialogDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  closeLabel: string
  /** O corpo (campos). O `<form>` envolve corpo e rodapé: o submit do rodapé é o do formulário. */
  children: ReactNode
  footer: ReactNode
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  pending?: boolean
  size?: 'md' | 'lg'
}

export const FormDialogDialog: FC<FormDialogDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  closeLabel,
  children,
  footer,
  onSubmit,
  pending = false,
  size = 'md',
}) => (
  <FormDialogRoot open={open} onOpenChange={onOpenChange} pending={pending}>
    <Modal.Dialog.Portal>
      <Modal.Dialog.Overlay />
      <Modal.Dialog.Content className={cn(size === 'lg' && 'max-w-3xl')}>
        <FormDialogForm onSubmit={onSubmit}>
          <Modal.Dialog.Header>
            <div className="min-w-0">
              <Modal.Dialog.Title>{title}</Modal.Dialog.Title>
              {description ? <Modal.Dialog.Description>{description}</Modal.Dialog.Description> : null}
            </div>
            <Modal.Dialog.Close aria-label={closeLabel} disabled={pending} />
          </Modal.Dialog.Header>
          <Modal.Dialog.Body className="flex flex-col gap-5">{children}</Modal.Dialog.Body>
          <Modal.Dialog.Footer>{footer}</Modal.Dialog.Footer>
        </FormDialogForm>
      </Modal.Dialog.Content>
    </Modal.Dialog.Portal>
  </FormDialogRoot>
)
