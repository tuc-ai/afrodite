'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'
import { ChartDonut } from '../donut/donut.tsx'

export type DonutTableSlice = {
  key: string
  label: string
  value: number
  /** Cor da fatia — a canônica da entidade ou a posição na paleta categórica. */
  color: string
  /** Texto do `title` da linha (ex.: o nome inteiro quando o rótulo trunca). */
  hint?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex w-full flex-col items-center gap-5 @md:flex-row @md:gap-6',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartDonutTableProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    slices: DonutTableSlice[]
    /** O denominador dos percentuais — o total do recorte, não a soma das fatias. */
    total: number
    locale: string
    /** Diâmetro natural da rosca em px. */
    size?: number
    /**
     * `compact` encolhe a legenda (texto `xs`, vãos menores) e deixa a ROSCA
     * ceder largura antes da legenda, para os dois caberem lado a lado num card
     * de altura fixa; `comfortable` é para card com largura sobrando, onde a
     * rosca não encolhe.
     */
    legend?: 'comfortable' | 'compact'
  }

export const ChartDonutTable: FC<ChartDonutTableProps> = ({
  className,
  variant,
  slices,
  total,
  locale,
  size = 200,
  legend = 'comfortable',
  ...rest
}) => {
  const compact = legend === 'compact'
  const format = (value: number) => value.toLocaleString(locale)
  const percent = (value: number) =>
    (total > 0 ? value / total : 0).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 1 })

  return (
    <div
      {...rest}
      data-tag={tags.donutTable}
      className={cn(
        variants({ variant }),
        // Compacta, a legenda não estica até a borda do card: em card largo os
        // números ficavam a meio metro dos rótulos. Ela ganha um teto de largura
        // e o par rosca + legenda se centraliza no espaço que sobrar.
        compact && 'justify-center gap-4 @md:gap-4',
        className,
      )}
    >
      <ChartDonut
        data={slices}
        legend={false}
        size={size}
        formatValue={format}
        // Em card estreito a rosca encolhe até 96px e a legenda mantém os
        // números legíveis; no modo confortável ela fica no diâmetro pedido.
        className={compact ? 'min-w-24 shrink' : 'shrink-0'}
      />

      <ul
        className={cn(
          'flex min-w-0 flex-col',
          // A legenda compacta tem base fixa e não encolhe: a rosca cede primeiro.
          compact ? 'max-w-80 shrink-0 grow basis-40 gap-2' : 'w-full flex-1 gap-2.5',
        )}
      >
        {slices.map((slice) => (
          <li
            key={slice.key}
            title={slice.hint}
            className={cn('flex items-center', compact ? 'gap-2 text-xs' : 'gap-2.5 text-sm')}
          >
            <span
              className={cn('shrink-0 rounded-full bg-(--chart-color)', compact ? 'size-2' : 'size-2.5')}
              style={{ '--chart-color': slice.color } as CSSProperties}
              aria-hidden
            />
            <span className="min-w-0 flex-1 truncate text-content-muted">{slice.label}</span>
            <span className="font-semibold text-content tabular-nums">{format(slice.value)}</span>
            <span
              className={cn(
                'shrink-0 text-right text-content-subtle text-xs tabular-nums',
                compact ? 'w-9' : 'w-12',
              )}
            >
              {percent(slice.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
