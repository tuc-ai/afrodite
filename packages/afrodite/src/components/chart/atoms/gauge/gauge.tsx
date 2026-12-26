import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, useId } from 'react'
import { cn } from '../../../../cn.ts'
import { arcPath, polarPoint } from '../../chart.math.ts'
import { CHART_TRACK, formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative inline-flex flex-col items-center',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartGaugeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    value: number
    min?: number
    max?: number
    label?: string
    /** Valor central já formatado (default: número pt-BR). */
    formatValue?: (value: number) => string
    /** Gradiente do arco (início → fim). Default: rampa da marca (subtle → accent). */
    colors?: [string, string]
    /** Ponteiro (agulha). */
    needle?: boolean
    /** Largura em px (a altura acompanha o arco de 240°). */
    size?: number
  }

const VIEW = 200
/** Arco de 240°: começa em -120° e termina em +120° (0° = topo). */
const START = -120
const SWEEP = 240
const STROKE = 14

/** Medidor: arco 240° com gradiente, ticks recessivos e valor central. */
export const ChartGauge: FC<ChartGaugeProps> = ({
  className,
  variant,
  value,
  min = 0,
  max = 100,
  label,
  formatValue = formatChartValue,
  colors = ['var(--accent-subtle)', 'var(--accent)'],
  needle = false,
  size = 180,
  style,
  ...rest
}) => {
  const clamped = Math.max(min, Math.min(max, value))
  const fraction = max > min ? (clamped - min) / (max - min) : 0
  const endAngle = START + SWEEP * fraction
  const radius = VIEW / 2 - STROKE / 2 - 4
  const center = VIEW / 2
  const gradientId = useId()

  const ticks = Array.from({ length: 13 }, (_, index) => {
    const angle = START + (SWEEP / 12) * index
    const outer = polarPoint(center, center, radius - STROKE / 2 - 3, angle)
    const inner = polarPoint(center, center, radius - STROKE / 2 - (index % 3 === 0 ? 11 : 7), angle)
    return { key: angle, outer, inner, major: index % 3 === 0 }
  })

  const needleTip = polarPoint(center, center, radius - STROKE - 14, endAngle)

  return (
    <div
      {...rest}
      data-tag={tags.gauge}
      className={cn(variants({ variant }), 'h-(--gauge-height) w-(--gauge-width)', className)}
      style={
        { ...style, '--gauge-width': `${size}px`, '--gauge-height': `${size * 0.82}px` } as CSSProperties
      }
      role="img"
      // `/` em vez de "de": símbolo não tem idioma, e `ui/` não escreve texto.
      aria-label={`${label ? `${label}: ` : ''}${formatValue(clamped)} / ${formatValue(max)}`}
    >
      <svg
        viewBox={`0 0 ${VIEW} ${VIEW * 0.82}`}
        className="size-full overflow-visible"
        role="presentation"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="100%" stopColor={colors[1]} />
          </linearGradient>
        </defs>

        <path
          d={arcPath(center, center, radius, START, START + SWEEP)}
          fill="none"
          stroke={CHART_TRACK}
          strokeWidth={STROKE}
          strokeLinecap="round"
        />
        {fraction > 0 ? (
          <path
            d={arcPath(center, center, radius, START, Math.max(endAngle, START + 2))}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
          />
        ) : null}

        {ticks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.inner.x}
            y1={tick.inner.y}
            x2={tick.outer.x}
            y2={tick.outer.y}
            stroke={tick.major ? 'var(--border-strong)' : 'var(--border)'}
            strokeWidth={tick.major ? 2 : 1}
            strokeLinecap="round"
          />
        ))}

        {needle ? (
          <>
            <line
              x1={center}
              y1={center}
              x2={needleTip.x}
              y2={needleTip.y}
              stroke="var(--content)"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <circle
              cx={center}
              cy={center}
              r={5}
              fill="var(--surface-card)"
              stroke="var(--content)"
              strokeWidth={2.5}
            />
          </>
        ) : null}
      </svg>

      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 flex flex-col items-center text-center',
          needle ? 'bottom-0' : 'top-1/2 -translate-y-1/3',
        )}
      >
        <span className="font-bold text-[26px] text-content leading-none tabular-nums">
          {formatValue(clamped)}
        </span>
        {label ? <span className="mt-1 text-content-muted text-xs">{label}</span> : null}
      </div>
    </div>
  )
}
