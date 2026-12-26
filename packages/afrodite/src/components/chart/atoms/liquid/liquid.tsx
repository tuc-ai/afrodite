import { cva, type VariantProps } from 'class-variance-authority'
import { type CSSProperties, type FC, type HTMLAttributes, useId } from 'react'
import { cn } from '../../../../cn.ts'
import { CHART_COLORS, formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative inline-flex',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartLiquidProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    /** Percentual 0–100 (nível do líquido). */
    percent: number
    label?: string
    color?: string
    /** Diâmetro em px. */
    size?: number
  }

const VIEW = 120
const RADIUS = 54

/**
 * Nível d'água: círculo com ondas preenchidas até o percentual e o número em destaque — o valor
 * está sempre no texto, nunca só no nível.
 */
export const ChartLiquid: FC<ChartLiquidProps> = ({
  className,
  variant,
  percent,
  label,
  color = CHART_COLORS[0],
  size = 112,
  style,
  ...rest
}) => {
  const clamped = Math.max(0, Math.min(100, percent))
  const clipId = useId()
  const level = VIEW / 2 + RADIUS - (clamped / 100) * RADIUS * 2

  // Duas ondas suaves defasadas cruzando o círculo no nível do percentual.
  const waveBack = `M -20 ${level + 4} Q 10 ${level - 6}, 40 ${level + 2} T 100 ${level} T 160 ${level + 3} V ${VIEW + 20} H -20 Z`
  const waveFront = `M -20 ${level} Q 15 ${level + 8}, 45 ${level} T 105 ${level + 5} T 160 ${level - 2} V ${VIEW + 20} H -20 Z`

  return (
    <div
      {...rest}
      data-tag={tags.liquid}
      className={cn(variants({ variant }), 'size-(--chart-size)', className)}
      style={{ ...style, '--chart-size': `${size}px` } as CSSProperties}
      role="img"
      aria-label={`${label ? `${label}: ` : ''}${Math.round(clamped)}%`}
    >
      <svg viewBox={`0 0 ${VIEW} ${VIEW}`} className="size-full" role="presentation" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx={VIEW / 2} cy={VIEW / 2} r={RADIUS - 4} />
          </clipPath>
        </defs>
        <circle
          cx={VIEW / 2}
          cy={VIEW / 2}
          r={RADIUS}
          fill="var(--surface-card)"
          stroke={color}
          strokeOpacity={0.35}
          strokeWidth={2}
        />
        <g clipPath={`url(#${clipId})`}>
          <path d={waveBack} fill={color} opacity={0.25} />
          <path d={waveFront} fill={color} opacity={0.45} />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-bold text-[22px] text-content leading-none tabular-nums">
          {formatChartValue(clamped)}%
        </span>
        {label ? (
          <span className="mt-0.5 max-w-[80%] truncate text-[10px] text-content-muted">{label}</span>
        ) : null}
      </div>
    </div>
  )
}
