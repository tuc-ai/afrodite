import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { ModalDetailCard } from './card.tsx'

const fieldVariants = cva('', {
  variants: {
    layout: {
      stacked: 'flex flex-col items-stretch gap-2',
      inline: 'flex items-center justify-between gap-4',
    },
  },
  defaultVariants: { layout: 'stacked' },
})

const valueVariants = cva('text-content', {
  variants: {
    layout: {
      stacked: 'font-medium text-sm leading-relaxed',
      inline: 'min-w-0 flex-1 text-right font-medium text-base leading-snug',
    },
  },
  defaultVariants: { layout: 'stacked' },
})

export type ModalDetailFieldProps = VariantProps<typeof fieldVariants> & {
  label: string
  value: ReactNode
  className?: string
  valueClassName?: string
}

/** Delega ao `Detail.Card` — a marca no DOM é a do card (`modal:detail:card`). */
export const ModalDetailField: FC<ModalDetailFieldProps> = ({
  className,
  layout,
  label,
  value,
  valueClassName,
}) => (
  <ModalDetailCard className={cn(fieldVariants({ layout }), className)}>
    <span className="font-semibold text-[11px] text-content-subtle uppercase tracking-[0.16em]">{label}</span>
    <span className={cn(valueVariants({ layout }), valueClassName)}>{value}</span>
  </ModalDetailCard>
)
