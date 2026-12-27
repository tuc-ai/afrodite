'use client'

import { type FC, type ReactNode, useEffect, useId } from 'react'
import { AlertDialogCancel } from '../cancel/cancel.tsx'
import { AlertDialogClose } from '../close/close.tsx'
import { AlertDialogConfirm } from '../confirm/confirm.tsx'
import { AlertDialogContent } from '../content/content.tsx'
import { AlertDialogDescription } from '../description/description.tsx'
import { AlertDialogDetail } from '../detail/detail.tsx'
import { AlertDialogError } from '../error/error.tsx'
import { AlertDialogFooter } from '../footer/footer.tsx'
import { AlertDialogHeader } from '../header/header.tsx'
import { AlertDialogIcon, type AlertDialogTone } from '../icon/icon.tsx'
import { AlertDialogOverlay } from '../overlay/overlay.tsx'
import { AlertDialogPortal } from '../portal/portal.tsx'
import { AlertDialogRoot } from '../root/root.tsx'
import { AlertDialogTitle } from '../title/title.tsx'

export type AlertDialogDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  cancelLabel: string
  confirmLabel: string
  pendingLabel?: string
  closeLabel: string
  onConfirm: () => void
  pending?: boolean
  tone?: AlertDialogTone
  icon?: ReactNode
  detail?: ReactNode
  error?: ReactNode
  /** The dialog left. Move the focus here when what opened it is gone. */
  onClosed?: () => void
}

const DialogError: FC<{ pending: boolean; children: ReactNode }> = ({ pending, children }) => {
  const id = useId()
  useEffect(() => {
    const alert = pending ? null : document.getElementById(id)
    if (alert && !alert.parentElement?.contains(document.activeElement)) alert.focus()
  }, [pending, id])
  return (
    <AlertDialogError id={id} tabIndex={-1} className="outline-none">
      {children}
    </AlertDialogError>
  )
}

export const AlertDialogDialog: FC<AlertDialogDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  cancelLabel,
  confirmLabel,
  pendingLabel,
  closeLabel,
  onConfirm,
  pending = false,
  tone = 'danger',
  icon,
  detail,
  error,
  onClosed,
}) => (
  <AlertDialogRoot open={open} onOpenChange={onOpenChange} onClosed={onClosed} pending={pending}>
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone={tone}>{icon}</AlertDialogIcon>
          <AlertDialogClose label={closeLabel} disabled={pending} />
        </AlertDialogHeader>

        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{description}</AlertDialogDescription>

        {detail ? <AlertDialogDetail>{detail}</AlertDialogDetail> : null}
        {error ? <DialogError pending={pending}>{error}</DialogError> : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogConfirm tone={tone} pending={pending} pendingLabel={pendingLabel} onClick={onConfirm}>
            {confirmLabel}
          </AlertDialogConfirm>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
)
