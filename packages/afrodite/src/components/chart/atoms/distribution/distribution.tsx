'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { chartColor, formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'
import { ChartLegend } from '../legend/legend.tsx'
import { ChartTooltip } from '../tooltip/tooltip.tsx'

export type DistributionSlice = {
  key: string
  label: string
  value: number
  /** Fixe a cor quando a entidade já tem cor canônica no produto (status etc.). */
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

export type ChartDistributionProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    slices: DistributionSlice[]
    totalLabel?: string
    formatValue?: (value: number) => string
    locale?: string
    /** Altura da barra em px. */
    barHeight?: number
    legend?: boolean
    /** Disposição da legenda — ver `ChartLegend`. `grid` = duas por linha. */
    legendLayout?: 'inline' | 'grid'
  }

/**
 * Textura de hachura diagonal sobre a cor do segmento — listras da própria
 * superfície do tema (via `color-mix` com o token `--surface`), nunca um
 * hex novo: a textura é um segundo canal além da cor, e troca sozinha com o
 * tema junto com o resto da paleta.
 *
 * A listra acompanha a altura em vez de ser fixa: hachura mais larga que a peça
 * que ela preenche não lê como textura, lê como listra solta — e a mesma listra
 * de 2px que funciona numa fita de 12px some numa barra de 40px.
 */
const hatchOverlay = (height: number): string => {
  const stripe = Math.max(2, Math.round(height / 6))
  const period = Math.round(stripe * 2.5)
  return `repeating-linear-gradient(135deg, color-mix(in oklch, var(--surface) 22%, transparent) 0 ${stripe}px, transparent ${stripe}px ${period}px)`
}

/**
 * Raio e vão derivam da altura para a barra manter a mesma proporção em
 * qualquer tamanho. O teto de 16px existe para o segmento não virar pílula: raio
 * maior que isso come a própria área que deveria representar o valor, e a fatia
 * mínima passa a mentir a largura.
 */
const segmentRadius = (height: number): number => Math.min(16, Math.round(height / 3))
const segmentGap = (height: number): number => Math.max(2, Math.round(height / 6))

export const ChartDistribution: FC<ChartDistributionProps> = ({
  className,
  variant,
  slices,
  totalLabel,
  formatValue,
  locale,
  barHeight = 32,
  legend = true,
  legendLayout = 'inline',
  ...rest
}) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const format = formatValue ?? ((value: number) => formatChartValue(value, locale))

  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  if (total === 0) return null

  const colored = slices.map((slice, index) => ({ ...slice, fill: chartColor(index, slice.color) }))
  const segments = colored.filter((slice) => slice.value > 0)
  const percentOf = (value: number) => Math.round((value / total) * 100)

  const ariaLabel = [
    totalLabel ? `${totalLabel}: ${format(total)}` : null,
    ...segments.map((slice) => `${slice.label}: ${format(slice.value)} (${percentOf(slice.value)}%)`),
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div {...rest} data-tag={tags.distribution} className={cn(variants({ variant }), className)}>
      {totalLabel ? (
        <div className="flex items-baseline justify-end gap-1.5">
          <span className="text-content-muted text-xs">{totalLabel}</span>
          <span className="font-semibold text-content text-sm tabular-nums">{format(total)}</span>
        </div>
      ) : null}

      {/* O vão é o menor que ainda separa os segmentos na altura escolhida: cada
          pixel de vão é largura roubada da proporção que a barra existe para mostrar. */}
      <div
        role="img"
        aria-label={ariaLabel}
        className="flex h-(--bar-height) w-full gap-(--bar-gap)"
        style={
          {
            '--bar-height': `${barHeight}px`,
            '--bar-gap': `${segmentGap(barHeight)}px`,
          } as CSSProperties
        }
      >
        {segments.map((segment, index) => {
          const dimmed = hovered !== null && hovered !== segment.key
          return (
            // biome-ignore lint/a11y/noStaticElementInteractions: hover só destaca o segmento/tooltip (decorativo); valores ficam no aria-label e na legenda
            <div
              key={segment.key}
              className="relative min-w-(--segment-min) grow-(--segment-grow) basis-0"
              /* flex-grow proporcional ao valor: o navegador redistribui o excedente das larguras
                 mínimas e a soma continua exatamente a largura do trilho. O mínimo é fixo e
                 pequeno — só o bastante para a fatia de 1 item continuar clicável e visível
                 sem roubar largura perceptível das outras. */
              style={
                {
                  '--segment-grow': segment.value,
                  '--segment-min': `${segmentRadius(barHeight) * 2}px`,
                } as CSSProperties
              }
              onMouseEnter={() => setHovered(segment.key)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === segment.key ? (
                <ChartTooltip
                  title={segment.label}
                  rows={[
                    {
                      color: segment.fill,
                      label: `${percentOf(segment.value)}%`,
                      value: format(segment.value),
                    },
                  ]}
                  className={cn(
                    '-translate-x-1/2 absolute bottom-full left-1/2 z-10 mb-2',
                    index === 0 && 'translate-x-0 left-0',
                    index === segments.length - 1 && '-translate-x-full left-full',
                  )}
                />
              ) : null}
              <span
                className={cn(
                  'absolute inset-0 rounded-(--segment-radius) bg-(--chart-color) bg-(image:--segment-hatch) ring-1 ring-border/30 ring-inset transition-opacity duration-(--duration-base) motion-reduce:transition-none',
                  dimmed ? 'opacity-40' : 'opacity-100',
                )}
                style={
                  {
                    '--chart-color': segment.fill,
                    '--segment-hatch': hatchOverlay(barHeight),
                    '--segment-radius': `${segmentRadius(barHeight)}px`,
                  } as CSSProperties
                }
              />
            </div>
          )
        })}
      </div>

      {legend ? (
        <ChartLegend
          items={colored.map((slice) => ({
            key: slice.key,
            label: slice.label,
            color: slice.fill,
            value: format(slice.value),
            hint: `${percentOf(slice.value)}%`,
          }))}
          hoveredKey={hovered}
          onHover={setHovered}
          align="start"
          layout={legendLayout}
        />
      ) : null}
    </div>
  )
}
