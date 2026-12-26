import type { FC, ReactNode } from 'react'
import { Button } from '../../../button/index.tsx'
import type { AlertDialogTone } from '../icon/icon.tsx'

export type AlertDialogConfirmProps = {
  tone?: AlertDialogTone
  pending?: boolean
  pendingLabel?: ReactNode
  onClick: () => void
  children: ReactNode
}

/** Confirmar: paleta pelo tom, estado de carregamento enquanto `pending`. Delega ao `Button.Root`. */
export const AlertDialogConfirm: FC<AlertDialogConfirmProps> = ({
  children,
  tone = 'danger',
  pending = false,
  pendingLabel,
  onClick,
}) => (
  <Button.Root
    palette={tone === 'danger' ? 'danger' : 'success'}
    onClick={onClick}
    state={pending ? 'loading' : 'default'}
    pendingLabel={pendingLabel}
    fullWidth
    className="sm:w-auto"
  >
    {children}
  </Button.Root>
)
