'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import {
  type CSSProperties,
  type FC,
  type HTMLAttributes,
  type MouseEvent,
  useId,
  useRef,
  useState,
} from 'react'
import { cn } from '../../../../cn.ts'
import { lineSegments, type Point, smoothSegments } from '../../chart.math.ts'
import { CHART_GRID, chartColor, formatChartValue, niceScale } from '../../chart.palette.ts'
import { useElementWidth } from '../../hooks/element-width.chart.hook.ts'
import { tags } from '../../props.ts'
import { ChartLegend } from '../legend/legend.tsx'
import { ChartTooltip } from '../tooltip/tooltip.tsx'

export type LineSeries = {
  key: string
  label: string
  /**
   * Texto de apoio do rótulo (ex.: a descrição de um código de infração). Na
   * legenda sai truncado numa linha e inteiro no balão de hover; no tooltip
   * acompanha o rótulo em cor mais fraca.
   */
  description?: string
  values: number[]
  color?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard: '@container',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartLineProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    /** Rótulos do eixo x (mesmo comprimento dos `values` das séries). */
    labels: string[]
    series: LineSeries[]
    /** Curvas suaves **monotônicas** — arredondam sem inventar pico nem vale. */
    smooth?: boolean
    area?: boolean
    stacked?: boolean
    partialLastLabel?: string
    formatValue?: (value: number) => string
    locale?: string
    /** Altura da área de plotagem em px. */
    height?: number
    /**
     * Onde a legenda fica: `bottom` (padrão) em pílulas sob o gráfico; `side`
     * em coluna à direita, com uma linha por série e respiro entre elas — para
     * rótulos longos, que em pílulas quebravam em três linhas desalinhadas. Em
     * card estreito (abaixo de `@lg`) a coluna volta para baixo.
     */
    legendPlacement?: 'bottom' | 'side'
    /**
     * Só com a legenda embaixo: `center` (padrão) agrupa as pílulas no meio;
     * `between` as distribui pela largura toda do card — primeira e última
     * alinhadas às bordas, como o título e o controle do cabeçalho.
     */
    legendAlign?: 'center' | 'between'
    /**
     * Só com a legenda embaixo: N colunas de largura igual (ver `ChartLegend`).
     * Para legendas que SEMPRE quebram — com `between`, a quebra natural deixa a
     * última linha espalhada e desalinhada da de cima. Ignora `legendAlign`.
     */
    legendColumns?: number
  }

const W = 560
const H = 220
const PAD_Y = 8
/** Acima disto os marcadores fixos viram ruído; só o ponto sob o cursor aparece. */
const MAX_FIXED_MARKERS = 24
/** Teto de rótulos no eixo x — acima disto mostra 1 a cada N. */
const MAX_X_LABELS = 12
/** Largura média de um caractere do rótulo do eixo x (11px) e o respiro mínimo entre dois rótulos. */
const X_LABEL_CHAR_PX = 6.2
const X_LABEL_GAP_PX = 16
/** Largura, em px de tela, da faixa invisível que faz a linha responder ao cursor. */
const LINE_HIT_WIDTH = 14

const pathOf = (points: Point[], segments: string[]): string => {
  const [first] = points
  return first ? [`M ${first.x} ${first.y}`, ...segments].join(' ') : ''
}

/**
 * Linha/área multi-série: escala de valor à esquerda com gridlines nos mesmos
 * ticks, curva monotônica, marcadores redondos, crosshair por índice com tooltip
 * e legenda em pílulas.
 *
 * O cursor sobre a área de plotagem liga o crosshair da coluna e o tooltip com
 * TODAS as séries; sobre uma linha (ou um item da legenda), as outras apagam e o
 * tooltip mostra só aquela — com o rótulo inteiro, porque uma linha só tem espaço.
 *
 * O SVG estica com `preserveAspectRatio="none"` para ocupar a largura que tiver;
 * por isso **só linha e área vivem nele** (o traço usa `non-scaling-stroke`).
 * Tudo que tem forma própria — marcador, rótulo, tooltip — é HTML posicionado em
 * porcentagem: um `<circle>` dentro do SVG esticado vira elipse.
 */
export const ChartLine: FC<ChartLineProps> = ({
  className,
  variant,
  labels,
  series,
  smooth = true,
  area = false,
  stacked = false,
  partialLastLabel,
  formatValue: formatValueProp,
  locale,
  height = 220,
  legendPlacement = 'bottom',
  legendAlign = 'center',
  legendColumns,
  ...rest
}) => {
  const formatValue = formatValueProp ?? ((value: number) => formatChartValue(value, locale))
  const gradientId = useId()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [hoveredSeries, setHoveredSeries] = useState<string | null>(null)
  const plotRef = useRef<HTMLDivElement>(null)
  const plotWidth = useElementWidth(plotRef)

  const count = labels.length
  if (count === 0 || series.length === 0) return null

  const stackedValues = stacked
    ? series.map((_, seriesIndex) =>
        labels.map((_, index) =>
          series.slice(0, seriesIndex + 1).reduce((sum, item) => sum + (item.values[index] ?? 0), 0),
        ),
      )
    : series.map((item) => item.values)

  const allValues = stackedValues.flat()
  const { max, ticks } = niceScale(Math.max(...allValues, 1), { integer: allValues.every(Number.isInteger) })

  // Pontos no CENTRO de cada faixa (boundary gap): alinha com as colunas de hover e os rótulos.
  const stepX = W / count
  const yOf = (value: number) => H - PAD_Y - (value / max) * (H - PAD_Y * 2)
  const pointsOf = (values: number[]): Point[] =>
    values.map((value, index) => ({ x: (index + 0.5) * stepX, y: yOf(value) }))
  const segmentsOf = smooth ? smoothSegments : lineSegments
  /** Coordenada do viewBox → porcentagem do contêiner, para as camadas HTML. */
  const leftOf = (x: number) => `${(x / W) * 100}%`
  const topOf = (y: number) => `${(y / H) * 100}%`

  const partialIndex = partialLastLabel && count > 1 ? count - 1 : null

  const shapes = series.map((item, seriesIndex) => {
    const points = pointsOf(stackedValues[seriesIndex] ?? [])
    const segments = segmentsOf(points)
    const full = pathOf(points, segments)
    // Período em curso: o trecho sólido para no penúltimo ponto e o último sai tracejado.
    const line = partialIndex === null ? full : pathOf(points, segments.slice(0, -1))
    const tailStart = points[points.length - 2]
    const tailSegment = segments[segments.length - 1]
    const tail =
      partialIndex !== null && tailStart && tailSegment
        ? `M ${tailStart.x} ${tailStart.y} ${tailSegment}`
        : null
    const base = stacked && seriesIndex > 0 ? pointsOf(stackedValues[seriesIndex - 1] ?? []).reverse() : []
    const [baseHead] = base
    const areaPath = baseHead
      ? `${full} L ${baseHead.x} ${baseHead.y} ${segmentsOf(base).join(' ')} Z`
      : `${full} L ${points[points.length - 1]?.x ?? 0} ${H - PAD_Y} L ${points[0]?.x ?? 0} ${H - PAD_Y} Z`
    return { ...item, fill: chartColor(seriesIndex, item.color), points, full, line, tail, areaPath }
  })

  /** Altura média (viewBox) dos marcadores da coluna — decide para onde o tooltip foge. */
  const tooltipOnTop = (index: number) =>
    shapes.reduce((sum, shape) => sum + (shape.points[index]?.y ?? 0), 0) / shapes.length > H / 2

  /** As séries do tooltip: só a sob o cursor (linha ou legenda) ou todas. */
  const tooltipShapes = hoveredSeries ? shapes.filter((shape) => shape.key === hoveredSeries) : shapes

  const showFixedMarkers = count <= MAX_FIXED_MARKERS

  // Régua do eixo x: quantos rótulos cabem lado a lado na largura REAL da plotagem, estimando
  // cada um pelo rótulo mais comprido. Antes de medir (servidor, primeiro paint) vale o teto
  // fixo mais o corte por container query — depois, o número medido manda sozinho.
  const longestLabel = labels.reduce(
    (longest, label) => (label.length > longest.length ? label : longest),
    '',
  )
  const fittingLabels =
    plotWidth === null
      ? MAX_X_LABELS
      : Math.max(1, Math.floor(plotWidth / (longestLabel.length * X_LABEL_CHAR_PX + X_LABEL_GAP_PX)))
  const labelEvery = Math.ceil(count / Math.min(MAX_X_LABELS, fittingLabels))
  /** Só antes de medir: meia dúzia de rótulos cabe em qualquer card; acima disso o contêiner estreito mostra 1 a cada 2. */
  const thinWhenNarrow = plotWidth === null && Math.ceil(count / labelEvery) > 6

  const tickLabels = ticks.map((tick) => formatValue(tick))
  const widestTick = tickLabels.reduce((widest, label) => (label.length > widest.length ? label : widest), '')

  const sideLegend = legendPlacement === 'side' && series.length > 1

  /** Altura da plotagem (prop em px) para a régua de valor e a área do gráfico. */
  const plotHeightStyle = { '--plot-height': `${height}px` } as CSSProperties

  /** Índice da faixa sob o cursor, pela posição horizontal — as linhas por cima não roubam o evento. */
  const onPlotMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0) return
    const index = Math.min(
      count - 1,
      Math.max(0, Math.floor(((event.clientX - rect.left) / rect.width) * count)),
    )
    setHoveredIndex(index)
  }
  const onPlotMouseLeave = () => {
    setHoveredIndex(null)
    setHoveredSeries(null)
  }

  return (
    // O `@container` fica num invólucro PRÓPRIO: uma query de contêiner mede o
    // ancestral, nunca o próprio elemento — com o layout e o `@container` no
    // mesmo `div`, o `@lg:flex-row` nunca disparava e a legenda lateral caía
    // para baixo mesmo em card largo.
    <div {...rest} data-tag={tags.line} className={cn(variants({ variant }), className)}>
      <div className={cn('flex flex-col gap-3', sideLegend && '@lg:flex-row @lg:items-center @lg:gap-6')}>
        <div className={cn('flex gap-2', sideLegend && 'min-w-0 flex-1')}>
          {/* Escala de valor: a coluna se dimensiona pelo rótulo mais largo (invisível) e os
            rótulos reais ficam absolutos na altura EXATA da gridline correspondente. */}
          <div
            className="relative h-(--plot-height) shrink-0 text-[10px] text-content-muted tabular-nums"
            style={plotHeightStyle}
          >
            <span className="invisible block">{widestTick}</span>
            {ticks.map((tick, index) => (
              <span
                key={tick}
                className="-translate-y-1/2 absolute top-(--tick-top) right-0 whitespace-nowrap leading-none"
                style={{ '--tick-top': topOf(yOf(tick)) } as CSSProperties}
              >
                {tickLabels[index]}
              </span>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            {/* biome-ignore lint/a11y/noStaticElementInteractions: o mouse só liga crosshair/tooltip (decorativos); os valores estão na legenda e no resumo acessível */}
            <div
              ref={plotRef}
              className="relative h-(--plot-height)"
              style={plotHeightStyle}
              onMouseMove={onPlotMouseMove}
              onMouseLeave={onPlotMouseLeave}
            >
              <svg
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                className="absolute inset-0 size-full"
                role="presentation"
                aria-hidden="true"
              >
                {area && !stacked ? (
                  <defs>
                    {shapes.map((shape) => (
                      <linearGradient
                        key={shape.key}
                        id={`${gradientId}-${shape.key}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor={shape.fill} stopOpacity={0.28} />
                        <stop offset="100%" stopColor={shape.fill} stopOpacity={0.02} />
                      </linearGradient>
                    ))}
                  </defs>
                ) : null}

                {ticks.map((tick) => (
                  <line
                    key={tick}
                    x1={0}
                    x2={W}
                    y1={yOf(tick)}
                    y2={yOf(tick)}
                    stroke={CHART_GRID}
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={tick === 0 ? undefined : '4 6'}
                  />
                ))}

                {hoveredIndex !== null ? (
                  <line
                    x1={(hoveredIndex + 0.5) * stepX}
                    x2={(hoveredIndex + 0.5) * stepX}
                    y1={PAD_Y}
                    y2={H - PAD_Y}
                    stroke="var(--border-strong)"
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="3 4"
                  />
                ) : null}

                {shapes.map((shape) => (
                  <g
                    key={shape.key}
                    className="transition-opacity duration-(--duration-base) motion-reduce:transition-none"
                    style={{ opacity: hoveredSeries && hoveredSeries !== shape.key ? 0.2 : 1 }}
                  >
                    {area ? (
                      <path
                        d={shape.areaPath}
                        fill={stacked ? shape.fill : `url(#${gradientId}-${shape.key})`}
                        opacity={stacked ? 0.16 : 1}
                      />
                    ) : null}
                    <path
                      d={shape.line}
                      fill="none"
                      stroke={shape.fill}
                      strokeWidth={hoveredSeries === shape.key ? 3 : 2}
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {shape.tail ? (
                      <path
                        d={shape.tail}
                        fill="none"
                        stroke={shape.fill}
                        strokeWidth={hoveredSeries === shape.key ? 3 : 2}
                        vectorEffect="non-scaling-stroke"
                        strokeLinecap="round"
                        strokeDasharray="2 5"
                      />
                    ) : null}
                  </g>
                ))}
              </svg>

              {/* Colunas do tooltip: só posicionam a caixa na faixa sob o cursor — o índice vem do
                `onMouseMove` do invólucro, então nada aqui captura o mouse. */}
              <div className="pointer-events-none absolute inset-0 flex">
                {labels.map((label, index) => (
                  <div key={label + String(index)} className="relative h-full min-w-0 flex-1">
                    {hoveredIndex === index ? (
                      <ChartTooltip
                        title={label}
                        rows={tooltipShapes.map((shape) => ({
                          label: shape.label,
                          description: shape.description,
                          value: formatValue(shape.values[index] ?? 0),
                          color: shape.fill,
                        }))}
                        note={index === partialIndex ? partialLastLabel : undefined}
                        className={cn(
                          'absolute z-10',
                          // Foge do ponto: marcador na metade de cima → tooltip embaixo, e vice-versa.
                          tooltipOnTop(index) ? 'top-1' : 'bottom-1',
                          index > count / 2 ? 'right-[60%]' : 'left-[60%]',
                        )}
                      />
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Marcadores em HTML (8px + anel de 2px da superfície): redondos em qualquer largura.
                O do período em curso é vazado — mesmo código visual do trecho tracejado. */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {shapes.map((shape) =>
                  shape.points.map((point, index) => {
                    const hovered = hoveredIndex === index
                    if (!showFixedMarkers && !hovered) return null
                    const partial = index === partialIndex

                    // Tamanho (10px sob o cursor, 8px em repouso), anel e opacidade são classes;
                    // posição e cor da série chegam em runtime pelas custom properties.
                    return (
                      <span
                        key={`${shape.key}-${labels[index]}-${String(index)}`}
                        className={cn(
                          '-translate-x-1/2 -translate-y-1/2 absolute top-(--marker-top) left-(--marker-left) rounded-full shadow-[0_0_0_2px_var(--surface-card)] transition-opacity duration-(--duration-base) motion-reduce:transition-none',
                          hovered ? 'size-2.5' : 'size-2',
                          partial
                            ? 'border-(--chart-color) border-2 bg-(--surface-card)'
                            : 'bg-(--chart-color)',
                          hoveredSeries && hoveredSeries !== shape.key ? 'opacity-20' : 'opacity-100',
                        )}
                        style={
                          {
                            '--marker-left': leftOf(point.x),
                            '--marker-top': topOf(point.y),
                            '--chart-color': shape.fill,
                          } as CSSProperties
                        }
                      />
                    )
                  }),
                )}
              </div>

              {/* Alvo de hover das linhas, por cima de tudo: cada série ganha um traço invisível e
                largo (em px de tela, graças ao `non-scaling-stroke`) que só responde no próprio
                traço — fora dele o cursor cai no invólucro e o crosshair segue normal. */}
              {series.length > 1 ? (
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 size-full"
                  role="presentation"
                  aria-hidden="true"
                >
                  {shapes.map((shape) => (
                    // biome-ignore lint/a11y/noStaticElementInteractions: o hover só destaca a série (decorativo); os valores estão na legenda e no resumo acessível
                    <path
                      key={shape.key}
                      d={shape.full}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={LINE_HIT_WIDTH}
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ pointerEvents: 'stroke' }}
                      onMouseEnter={() => setHoveredSeries(shape.key)}
                      onMouseLeave={() => setHoveredSeries(null)}
                    />
                  ))}
                </svg>
              ) : null}
            </div>

            {/* Régua do eixo x. Nada de reticências: rótulo cortado ("out. …") não informa. Sobrou
              rótulo para a largura? Mostra 1 a cada N, com N calculado pela largura medida. Antes
              da medida vale o corte por container query: 1 a cada 2N em contêiner estreito e, num
              card de celular (`@max-md`), 1 a cada 4N. */}
            <div className="flex">
              {labels.map((label, index) => (
                <span
                  key={label + String(index)}
                  className="flex min-w-0 flex-1 justify-center text-[11px] text-content-muted"
                >
                  {index % labelEvery === 0 ? (
                    <span
                      className={cn(
                        'whitespace-nowrap',
                        thinWhenNarrow && index % (labelEvery * 2) !== 0 && '@max-2xl:hidden',
                        thinWhenNarrow && index % (labelEvery * 4) !== 0 && '@max-md:hidden',
                      )}
                    >
                      {label}
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>

        {series.length > 1 ? (
          <ChartLegend
            items={shapes.map((shape) => ({
              key: shape.key,
              label: shape.label,
              description: shape.description,
              color: shape.fill,
            }))}
            hoveredKey={hoveredSeries}
            onHover={setHoveredSeries}
            align={sideLegend ? 'start' : legendAlign}
            columns={sideLegend ? undefined : legendColumns}
            className={sideLegend ? 'shrink-0 @lg:w-64 @lg:flex-col @lg:flex-nowrap @lg:gap-3.5' : undefined}
          />
        ) : null}
      </div>
    </div>
  )
}
