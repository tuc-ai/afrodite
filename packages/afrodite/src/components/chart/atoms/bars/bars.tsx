'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { chartColor, formatChartValue, niceCeil } from '../../chart.palette.ts'
import { tags } from '../../props.ts'

export type BarDatum = {
  key: string
  label: string
  value: number
  /** Apoio discreto ao lado do valor (ex.: o percentual do total) — já formatado. */
  hint?: string
  /** Contexto secundário depois do rótulo (ex.: o módulo de uma ação), para a cor não ser o único canal. */
  detail?: string
  color?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartBarsProps = Omit<HTMLAttributes<HTMLUListElement>, 'children'> &
  VariantProps<typeof variants> & {
    data: BarDatum[]
    /** Trilho de fundo até o teto da escala. */
    track?: boolean
    /** Rótulo de valor no fim de cada barra. */
    valueLabels?: boolean
    /**
     * `inline` — rótulo numa coluna fixa à esquerda da barra; a leitura padrão, exige card largo.
     * `above` — rótulo e valor numa linha acima da barra, que então ocupa a largura inteira. É a
     * única leitura possível em card estreito (1/4 da grade), onde a coluna de rótulo sozinha
     * comeria quase todo o espaço que deveria ser da barra.
     */
    labelPlacement?: 'inline' | 'above'
    /**
     * Largura da coluna de rótulo em px (só `inline`). O default cabe num status
     * curto; rótulos compostos ("Manutenção — recorrente") precisam de mais, senão
     * dois status distintos truncam para o MESMO texto visível e a lista mente.
     */
    labelWidth?: number
    formatValue?: (value: number) => string
    locale?: string
    /** Altura de cada barra em px. */
    barHeight?: number
  }

/**
 * Barras horizontais: rótulo, barra fina com topo arredondado e valor — a leitura nunca depende
 * só do comprimento/cor. A cor segue a POSIÇÃO do item em `data` (regra da paleta), salvo cor
 * canônica fixada pelo consumidor.
 */
export const ChartBars: FC<ChartBarsProps> = ({
  className,
  variant,
  data,
  track = true,
  valueLabels = true,
  labelPlacement = 'inline',
  labelWidth = 112,
  formatValue,
  locale,
  barHeight = 12,
  ...rest
}) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const format = formatValue ?? ((value: number) => formatChartValue(value, locale))

  if (data.length === 0) return null
  const max = niceCeil(Math.max(...data.map((item) => item.value), 1))
  const above = labelPlacement === 'above'

  return (
    <ul
      {...rest}
      data-tag={tags.bars}
      className={cn(variants({ variant }), above ? 'gap-3.5' : 'gap-2.5', className)}
    >
      {data.map((item, index) => {
        const fill = chartColor(index, item.color)
        const dimmed = hovered !== null && hovered !== item.key

        const label = (
          <span
            className={cn(
              'truncate text-content-muted text-xs',
              !above && 'w-(--label-width) shrink-0 text-right',
            )}
            style={above ? undefined : ({ '--label-width': `${labelWidth}px` } as CSSProperties)}
          >
            {item.label}
            {item.detail ? <span className="text-content-subtle"> · {item.detail}</span> : null}
          </span>
        )

        const value = valueLabels ? (
          <span className={cn('flex shrink-0 items-baseline gap-1.5 text-xs', !above && 'justify-end')}>
            <span className="font-semibold text-content tabular-nums">{format(item.value)}</span>
            {item.hint ? <span className="text-content-subtle tabular-nums">{item.hint}</span> : null}
          </span>
        ) : null

        const bar = (
          <span
            className={cn('relative h-(--bar-height)', above ? 'block w-full' : 'min-w-0 flex-1')}
            style={{ '--bar-height': `${barHeight}px` } as CSSProperties}
          >
            {track ? <span className="absolute inset-0 rounded-full bg-surface-sunken" aria-hidden /> : null}
            <span
              className={cn(
                'absolute inset-y-0 left-0 w-(--bar-width) rounded-full bg-(--chart-color)',
                item.value > 0 ? 'min-w-1.5' : 'min-w-0',
              )}
              style={
                {
                  '--bar-width': `${(item.value / max) * 100}%`,
                  '--chart-color': fill,
                } as CSSProperties
              }
            />
          </span>
        )

        return (
          <li
            key={item.key}
            className={cn(
              'flex transition-opacity duration-(--duration-base) motion-reduce:transition-none',
              above ? 'flex-col gap-1.5' : 'items-center gap-3',
              dimmed ? 'opacity-40' : 'opacity-100',
            )}
            onMouseEnter={() => setHovered(item.key)}
            onMouseLeave={() => setHovered(null)}
            title={`${item.label}${item.detail ? ` · ${item.detail}` : ''}: ${format(item.value)}`}
          >
            {above ? (
              <span className="flex items-baseline justify-between gap-2">
                {label}
                {value}
              </span>
            ) : (
              <>
                {label}
                {bar}
                {value}
              </>
            )}
            {above ? bar : null}
          </li>
        )
      })}
    </ul>
  )
}
