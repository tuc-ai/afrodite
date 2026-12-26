import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'

export type RankingDatum = {
  key: string
  label: string
  value: number
}

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col gap-3',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartRankingProps = Omit<HTMLAttributes<HTMLOListElement>, 'children'> &
  VariantProps<typeof variants> & {
    data: RankingDatum[]
    /** Quantos itens do topo ganham a cor cheia da marca (os demais ficam neutros). */
    highlightTop?: number
    formatValue?: (value: number) => string
  }

/**
 * Ranking: posição + rótulo + trilho fino + valor, ordenado do maior para o menor. Os primeiros
 * colocados ganham a cor da marca; o resto fica neutro.
 */
export const ChartRanking: FC<ChartRankingProps> = ({
  className,
  variant,
  data,
  highlightTop = 3,
  formatValue = formatChartValue,
  ...rest
}) => {
  if (data.length === 0) return null
  const sorted = [...data].sort((a, b) => b.value - a.value)
  const max = Math.max(...sorted.map((item) => item.value), 1)

  return (
    <ol {...rest} data-tag={tags.ranking} className={cn(variants({ variant }), className)}>
      {sorted.map((item, index) => {
        const highlighted = index < highlightTop
        return (
          <li
            key={item.key}
            className="flex flex-col gap-1"
            title={`${item.label}: ${formatValue(item.value)}`}
          >
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="flex min-w-0 items-baseline gap-2">
                <span
                  className={cn(
                    'shrink-0 font-bold tabular-nums',
                    highlighted ? 'text-accent' : 'text-content-muted',
                  )}
                >
                  {index + 1}º
                </span>
                <span className="truncate font-medium text-content">{item.label}</span>
              </span>
              <span className="shrink-0 font-semibold text-content tabular-nums">
                {formatValue(item.value)}
              </span>
            </div>
            <span className="relative h-1.5 w-full">
              <span className="absolute inset-0 rounded-full bg-surface-sunken" aria-hidden />
              <span
                className={cn(
                  'absolute inset-y-0 left-0 w-(--bar-width) rounded-full',
                  item.value > 0 ? 'min-w-1.5' : 'min-w-0',
                  highlighted ? 'bg-chart-1' : 'bg-border-strong',
                )}
                style={{ '--bar-width': `${(item.value / max) * 100}%` } as CSSProperties}
              />
            </span>
          </li>
        )
      })}
    </ol>
  )
}
