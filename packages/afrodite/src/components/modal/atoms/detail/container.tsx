import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { ModalDetailCard } from './card.tsx'

export type ModalDetailContainerProps = {
  label: string
  title: string
  subtitle?: string
  aside?: ReactNode
  children?: ReactNode
  className?: string
}

/** Delega ao `Detail.Card` — a marca no DOM é a do card (`modal:detail:card`). */
export const ModalDetailContainer: FC<ModalDetailContainerProps> = ({
  children,
  className,
  label,
  title,
  subtitle,
  aside,
}) => (
  <ModalDetailCard className={cn('gap-4', className)}>
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-[11px] text-content-subtle uppercase tracking-[0.18em]">{label}</p>
        <p className="mt-2 font-bold text-2xl text-content leading-none tracking-[0.08em]">{title}</p>
        {subtitle ? <p className="mt-2 text-content-muted text-sm leading-snug">{subtitle}</p> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
    {children ? <div className="mt-4">{children}</div> : null}
  </ModalDetailCard>
)
