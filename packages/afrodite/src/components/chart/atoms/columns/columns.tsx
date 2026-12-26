'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { chartColor, formatChartValue, niceCeil } from '../../chart.palette.ts'
import { tags } from '../../props.ts'
import { ChartLegend } from '../legend/legend.tsx'
import { ChartTooltip } from '../tooltip/tooltip.tsx'

export type ColumnSeries = {
  key: string
  label: string
  values: number[]
  color?: string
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

export type ChartColumnsProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    labels: string[]
    series: ColumnSeries[]
    mode?: 'stacked' | 'grouped' | 'percent'
    /** Trilho de fundo até o teto da escala. */
    track?: boolean
    /** Destaque do rótulo do último item do eixo x (ex.: mês atual). */
    highlightLast?: boolean
    formatValue?: (value: number) => string
    locale?: string
    /** Altura da área de plotagem em px. */
    height?: number
    /** Largura máxima de cada coluna em px. */
    maxColumnWidth?: number
    legendValues?: boolean
    caption?: string
  }

export const ChartColumns: FC<ChartColumnsProps> = ({
  className,
  variant,
  labels,
  series,
  mode = 'stacked',
  track = false,
  highlightLast = false,
  formatValue: formatValueProp,
  locale,
  height = 176,
  maxColumnWidth = 28,
  legendValues = true,
  caption,
  ...rest
}) => {
  const tableCaption = caption ?? rest['aria-label']
  const formatValue = formatValueProp ?? ((value: number) => formatChartValue(value, locale))
  const [hovered, setHovered] = useState<number | null>(null)

  const count = labels.length
  if (count === 0 || series.length === 0) return null

  const totals = labels.map((_, index) => series.reduce((sum, item) => sum + (item.values[index] ?? 0), 0))
  const rawMax =
    mode === 'percent'
      ? 100
      : mode === 'grouped'
        ? Math.max(...series.flatMap((item) => item.values), 1)
        : Math.max(...totals, 1)
  const max = mode === 'percent' ? 100 : niceCeil(rawMax)

  const colored = series.map((item, index) => ({ ...item, fill: chartColor(index, item.color) }))
  const isEmpty = totals.every((total) => total === 0)

  const heightPct = (value: number, total: number) => {
    if (mode === 'percent') return total > 0 ? (value / total) * 100 : 0
    return (value / max) * 100
  }

  return (
    <div {...rest} data-tag={tags.columns} className={cn(variants({ variant }), className)}>
      <div
        className="relative h-(--plot-height)"
        style={{ '--plot-height': `${height}px` } as CSSProperties}
        aria-hidden="true"
      >
        {/* Gridlines recessivas com a escala (teto e metade). */}
        <div className="absolute inset-x-0 top-0 border-border border-t border-dashed">
          <span className="absolute top-0.5 right-0 rounded bg-surface/80 px-1 text-[10px] text-content-muted tabular-nums">
            {mode === 'percent' ? '100%' : formatValue(max)}
          </span>
        </div>
        <div className="absolute inset-x-0 top-1/2 border-border border-t border-dashed">
          <span className="absolute top-0.5 right-0 rounded bg-surface/80 px-1 text-[10px] text-content-muted tabular-nums">
            {mode === 'percent' ? '50%' : formatValue(max / 2)}
          </span>
        </div>

        <div className="relative flex h-full items-end gap-1.5 sm:gap-2">
          {labels.map((label, index) => {
            const dimmed = hovered !== null && hovered !== index
            return (
              // biome-ignore lint/a11y/noStaticElementInteractions: hover só destaca a coluna/tooltip (decorativo); valores ficam na legenda e no tooltip
              <div
                key={label + String(index)}
                className="group relative flex h-full min-w-0 flex-1 flex-col justify-end"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
              >
                {hovered === index ? (
                  <ChartTooltip
                    title={label}
                    rows={colored.map((item) => ({
                      label: item.label,
                      value: formatValue(item.values[index] ?? 0),
                      color: item.fill,
                    }))}
                    className={cn(
                      '-translate-x-1/2 absolute bottom-full left-1/2 z-10 mb-2',
                      index === 0 && 'translate-x-0 left-0',
                      index === count - 1 && '-translate-x-full left-full',
                    )}
                  />
                ) : null}

                <div
                  className={cn(
                    'relative mx-auto flex h-full w-full max-w-(--column-max) flex-col justify-end transition-opacity duration-(--duration-base) motion-reduce:transition-none',
                    dimmed ? 'opacity-35' : 'opacity-100',
                  )}
                  style={{ '--column-max': `${maxColumnWidth}px` } as CSSProperties}
                >
                  {track ? (
                    <div
                      className="absolute inset-x-0 top-0 bottom-0 rounded-t-sm bg-surface-sunken"
                      aria-hidden
                    />
                  ) : null}

                  <div
                    className={cn(
                      'relative flex h-full w-full flex-col justify-end gap-0.5',
                      mode === 'grouped' && 'flex-row items-end gap-0.5',
                    )}
                  >
                    {mode === 'grouped'
                      ? colored.map((item) => (
                          <div
                            key={item.key}
                            className={cn(
                              'h-(--segment-height) min-w-0 flex-1 rounded-t-sm bg-(--chart-color)',
                              (item.values[index] ?? 0) > 0 ? 'min-h-0.75' : 'min-h-0',
                            )}
                            style={
                              {
                                '--segment-height': `${heightPct(item.values[index] ?? 0, totals[index] ?? 0)}%`,
                                '--chart-color': item.fill,
                              } as CSSProperties
                            }
                          />
                        ))
                      : [...colored]
                          .reverse()
                          .map((item) => ({ item, value: item.values[index] ?? 0 }))
                          .filter((segment) => segment.value > 0)
                          .map((segment, visibleIndex) => (
                            <div
                              key={segment.item.key}
                              className={cn(
                                'h-(--segment-height) min-h-0.75 w-full bg-(--chart-color)',
                                visibleIndex === 0 && 'rounded-t-sm',
                              )}
                              style={
                                {
                                  '--segment-height': `${heightPct(segment.value, totals[index] ?? 0)}%`,
                                  '--chart-color': segment.item.fill,
                                } as CSSProperties
                              }
                            />
                          ))}
                    {totals[index] === 0 && !track ? (
                      <div className="h-0.75 w-full rounded-full bg-border" />
                    ) : null}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex gap-1.5 sm:gap-2" aria-hidden="true">
        {labels.map((label, index) => (
          <span
            key={label + String(index)}
            className={cn(
              'min-w-0 flex-1 truncate text-center text-[11px]',
              highlightLast && index === count - 1 ? 'font-semibold text-content' : 'text-content-muted',
            )}
          >
            {label}
          </span>
        ))}
      </div>

      <table className="sr-only">
        {tableCaption ? <caption>{tableCaption}</caption> : null}
        <thead>
          <tr>
            <td />
            {colored.map((item) => (
              <th key={item.key} scope="col">
                {item.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, index) => (
            <tr key={label + String(index)}>
              <th scope="row">{label}</th>
              {colored.map((item) => (
                <td key={item.key}>{formatValue(item.values[index] ?? 0)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {series.length > 1 && !isEmpty ? (
        <ChartLegend
          items={colored.map((item) => ({
            key: item.key,
            label: item.label,
            color: item.fill,
            value: legendValues ? formatValue(item.values.reduce((sum, value) => sum + value, 0)) : undefined,
          }))}
          align="start"
          className="border-border border-t pt-3"
        />
      ) : null}
    </div>
  )
}
