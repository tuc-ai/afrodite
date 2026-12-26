import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { ArrowDown, ArrowUp } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

// Tom e direção são eixos separados: "subiu" pode ser bom (vazão) ou ruim (lead time).
// A cor nunca é o único sinal - `up`/`down` levam seta; `flat`/`none` ficam só no texto.
const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-w-0 items-center gap-1 text-[12px] leading-tight',
      custom: '',
    },
    tone: {
      positive: 'text-success-subtle-content',
      negative: 'text-danger-subtle-content',
      neutral: 'text-content-muted',
    },
  },
  defaultVariants: {
    variant: 'standard',
    tone: 'neutral',
  },
})

export type KpiCardDeltaTrend = 'up' | 'down' | 'flat' | 'none'
export type KpiCardDeltaTone = 'positive' | 'negative' | 'neutral'

export type KpiCardDeltaProps = Omit<VariantProps<typeof variants>, 'tone'> & {
  trend: KpiCardDeltaTrend
  tone: KpiCardDeltaTone
  label: string
  /** Variação visível (ex.: "+1,2 d"), ou "-" quando não há com o que comparar. */
  children: ReactNode
  className?: string
}

const ARROW = { up: ArrowUp, down: ArrowDown } as const

/** Linha secundária do KPI: variação contra o período anterior. Só apresentação, sem regra. */
export const KpiCardDelta: FC<KpiCardDeltaProps> = ({ trend, tone, label, children, className, variant }) => {
  const Arrow = trend === 'up' || trend === 'down' ? ARROW[trend] : null

  return (
    <span
      data-tag={tags.delta}
      data-trend={trend}
      data-tone={tone}
      className={cn(variants({ variant, tone }), className)}
    >
      {Arrow ? <Arrow className="size-3 shrink-0" aria-hidden="true" /> : null}
      <span className="shrink-0 font-semibold tabular-nums">{children}</span>{' '}
      <span className="truncate text-content-muted">{label}</span>
    </span>
  )
}
