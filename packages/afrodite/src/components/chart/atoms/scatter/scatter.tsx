'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, type KeyboardEvent, useRef, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { chartColor, formatChartValue, niceScale } from '../../chart.palette.ts'
import { useElementWidth } from '../../hooks/element-width.chart.hook.ts'
import { tags } from '../../props.ts'
import { ChartEmpty } from '../empty/empty.tsx'
import { ChartTooltip } from '../tooltip/tooltip.tsx'

export type ScatterDatum = {
  id: string
  x: Date | number
  y: number
  /** Point name (e.g. the card key) - tooltip title and start of the accessible name. */
  label?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex gap-2',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartScatterProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color'> &
  VariantProps<typeof variants> & {
    points: ScatterDatum[]
    label: string
    /** Axis names, used in the tooltip rows and in each point's accessible name. */
    xLabel: string
    yLabel: string
    emptyTitle: string
    emptyDescription: string
    /** Receives the numeric x (epoch ms when the datum is a `Date`). */
    formatX?: (value: number) => string
    formatY?: (value: number) => string
    /** Accessible name of a point; defaults to label, formatted x and formatted y. */
    pointLabel?: (point: ScatterDatum) => string
    /** Click or Enter/Space on a point. */
    onPointClick?: (point: ScatterDatum) => void
    /** Locale of the default formatters - same on server and browser (#418). */
    locale?: string
    /** Plot height in px. */
    height?: number
    color?: string
  }

/** X axis padding on each end, so the outermost point does not touch the edge. */
const X_PAD = 0.05
/** Screen px reserved per x tick label. */
const X_TICK_PX = 96
const MAX_X_TICKS = 6

const toNumber = (x: Date | number) => (typeof x === 'number' ? x : x.getTime())

/**
 * Scatter: one point per datum, value scale on the left with gridlines, linear x
 * axis (number or date) and a tooltip on hover and focus.
 *
 * Points are HTML buttons positioned in % (round at any width) with a roving
 * tabindex: one Tab stop for the chart, Left/Right walk the points in x order,
 * Home/End jump to the ends.
 */
export const ChartScatter: FC<ChartScatterProps> = ({
  className,
  variant,
  points,
  label,
  xLabel,
  yLabel,
  emptyTitle,
  emptyDescription,
  formatX: formatXProp,
  formatY: formatYProp,
  pointLabel,
  onPointClick,
  locale,
  height = 220,
  color,
  ...rest
}) => {
  const plotRef = useRef<HTMLDivElement>(null)
  const plotWidth = useElementWidth(plotRef)
  const pointRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [focusIndex, setFocusIndex] = useState(0)

  if (points.length === 0) {
    return (
      <ChartEmpty title={emptyTitle} className={className}>
        {emptyDescription}
      </ChartEmpty>
    )
  }

  const isDate = points.some((point) => point.x instanceof Date)
  const formatX =
    formatXProp ??
    (isDate
      ? (value: number) =>
          new Date(value).toLocaleDateString(locale, { day: '2-digit', month: 'short', timeZone: 'UTC' })
      : (value: number) => formatChartValue(value, locale))
  const formatY = formatYProp ?? ((value: number) => formatChartValue(value, locale))
  const nameOf =
    pointLabel ??
    ((point: ScatterDatum) =>
      [point.label, `${xLabel}: ${formatX(toNumber(point.x))}`, `${yLabel}: ${formatY(point.y)}`]
        .filter(Boolean)
        .join(', '))

  const sorted = points
    .map((datum) => ({ datum, x: toNumber(datum.x) }))
    .sort((a, b) => a.x - b.x || a.datum.y - b.datum.y)
  const minX = sorted[0]?.x ?? 0
  const maxX = sorted[sorted.length - 1]?.x ?? 0
  const span = maxX - minX
  const pad = span === 0 ? 1 : span * X_PAD
  const leftOf = (x: number) => ((x - minX + pad) / (span + pad * 2)) * 100

  const ys = points.map((point) => point.y)
  const { max, ticks } = niceScale(Math.max(...ys, 1), { integer: ys.every(Number.isInteger) })
  const topOf = (y: number) => 100 - (Math.max(0, y) / max) * 100

  const xTickCount =
    span === 0
      ? 1
      : Math.max(2, Math.min(MAX_X_TICKS, plotWidth === null ? 5 : Math.floor(plotWidth / X_TICK_PX)))
  const xTicks = Array.from({ length: xTickCount }, (_, index) =>
    xTickCount === 1 ? minX : minX + (span * index) / (xTickCount - 1),
  )
    .map((value) => ({ value, text: formatX(value) }))
    .filter((tick, index, all) => tick.text !== all[index - 1]?.text)

  const yTickLabels = ticks.map((tick) => formatY(tick))
  const widestTick = yTickLabels.reduce((widest, text) => (text.length > widest.length ? text : widest), '')
  const plotHeightStyle = { '--plot-height': `${height}px` } as CSSProperties

  const tabStop = Math.min(focusIndex, sorted.length - 1)
  const active = sorted.find((entry) => entry.datum.id === activeId)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = sorted.length - 1
    const target = {
      ArrowRight: tabStop + 1,
      ArrowLeft: tabStop - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    const index = Math.min(last, Math.max(0, target))
    setFocusIndex(index)
    pointRefs.current[index]?.focus()
  }

  return (
    <div {...rest} data-tag={tags.scatter} className={cn(variants({ variant }), className)}>
      <div
        className="relative h-(--plot-height) shrink-0 text-[10px] text-content-muted tabular-nums"
        style={plotHeightStyle}
        aria-hidden="true"
      >
        <span className="invisible block">{widestTick}</span>
        {ticks.map((tick, index) => (
          <span
            key={tick}
            className="-translate-y-1/2 absolute top-(--tick-top) right-0 whitespace-nowrap leading-none"
            style={{ '--tick-top': `${topOf(tick)}%` } as CSSProperties}
          >
            {yTickLabels[index]}
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div ref={plotRef} className="relative h-(--plot-height)" style={plotHeightStyle}>
          {ticks.map((tick) => (
            <div
              key={tick}
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 top-(--tick-top) border-border border-t',
                tick !== 0 && 'border-dashed',
              )}
              style={{ '--tick-top': `${topOf(tick)}%` } as CSSProperties}
            />
          ))}

          {/* biome-ignore lint/a11y/useSemanticElements: role=group names the points set without a fieldset frame */}
          <div
            role="group"
            aria-label={label}
            className="absolute inset-0"
            style={{ '--chart-color': chartColor(0, color) } as CSSProperties}
            onKeyDown={onKeyDown}
          >
            {sorted.map(({ datum, x }, index) => {
              const isActive = datum.id === activeId
              return (
                <button
                  key={datum.id}
                  ref={(node) => {
                    pointRefs.current[index] = node
                  }}
                  type="button"
                  tabIndex={index === tabStop ? 0 : -1}
                  aria-label={nameOf(datum)}
                  className={cn(
                    '-translate-x-1/2 -translate-y-1/2 absolute top-(--point-top) left-(--point-left) flex size-5 cursor-pointer items-center justify-center rounded-full outline-none',
                    isActive && 'z-1',
                  )}
                  style={
                    { '--point-left': `${leftOf(x)}%`, '--point-top': `${topOf(datum.y)}%` } as CSSProperties
                  }
                  onClick={() => onPointClick?.(datum)}
                  onMouseEnter={() => setActiveId(datum.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => {
                    setFocusIndex(index)
                    setActiveId(datum.id)
                  }}
                  onBlur={() => setActiveId(null)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-2.5 rounded-full bg-(--chart-color) shadow-[0_0_0_2px_var(--surface-card)] transition-transform duration-(--duration-base) motion-reduce:transition-none',
                      isActive && 'scale-140',
                    )}
                  />
                </button>
              )
            })}
          </div>

          {active ? (
            <ChartTooltip
              title={active.datum.label ?? formatX(active.x)}
              rows={[
                { label: xLabel, value: formatX(active.x) },
                { label: yLabel, value: formatY(active.datum.y) },
              ]}
              className={cn(
                'absolute top-(--point-top) left-(--point-left) z-10',
                leftOf(active.x) > 50 ? '-ml-4 -translate-x-full' : 'ml-4',
                topOf(active.datum.y) > 50 && '-translate-y-full',
              )}
              style={
                {
                  '--point-left': `${leftOf(active.x)}%`,
                  '--point-top': `${topOf(active.datum.y)}%`,
                } as CSSProperties
              }
            />
          ) : null}
        </div>

        <div className="relative h-4 text-[11px] text-content-muted" aria-hidden="true">
          {xTicks.map((tick) => (
            <span
              key={tick.value}
              className="-translate-x-1/2 absolute top-0 left-(--tick-left) whitespace-nowrap"
              style={{ '--tick-left': `${leftOf(tick.value)}%` } as CSSProperties}
            >
              {tick.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
