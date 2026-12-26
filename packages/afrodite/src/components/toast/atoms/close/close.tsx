import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { X } from '../../../icon/index.tsx'
import { IconButton } from '../../../icon-button/index.tsx'

export type ToastCloseProps = {
  /** Nome acessível do botão de fechar — obrigatório: ícone sozinho não tem nome. */
  label: string
  onClick: () => void
  className?: string
}

/** Fechar do toast. Delega ao `IconButton.Root` — sem `data-tag` próprio. */
export const ToastClose: FC<ToastCloseProps> = ({ className, label, onClick }) => (
  <IconButton.Root
    label={label}
    onClick={onClick}
    appearance="ghost"
    palette="neutral"
    size="sm"
    radius="full"
    className={cn('-my-0.5 shrink-0 text-content-muted hover:text-content', className)}
  >
    <X className="size-4" aria-hidden="true" />
  </IconButton.Root>
)
