import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { CHART_COLORS, CHART_TRACK } from '../../chart.palette.ts'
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

export type ChartProgressRingProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    /** Percentual 0–100. */
    percent: number
    label?: string
    color?: string
    /** Diâmetro em px. */
    size?: number
    strokeWidth?: number
  }

const VIEW = 120

/** Anel de progresso: trilho + arco único com % no centro. */
export const ChartProgressRing: FC<ChartProgressRingProps> = ({
  className,
  variant,
  percent,
  label,
  color = CHART_COLORS[0],
  size = 112,
  strokeWidth = 12,
  style,
  ...rest
}) => {
  const clamped = Math.max(0, Math.min(100, percent))
  const radius = (VIEW - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (clamped / 100) * circumference

  return (
    <div
      {...rest}
      data-tag={tags.progressRing}
      className={cn(variants({ variant }), 'size-(--chart-size)', className)}
      style={{ ...style, '--chart-size': `${size}px` } as CSSProperties}
      role="img"
      aria-label={`${label ? `${label}: ` : ''}${Math.round(clamped)}%`}
    >
      <svg
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className="-rotate-90 size-full"
        role="presentation"
        aria-hidden="true"
      >
        <circle
          cx={VIEW / 2}
          cy={VIEW / 2}
          r={radius}
          fill="none"
          stroke={CHART_TRACK}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={VIEW / 2}
          cy={VIEW / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-bold text-[22px] text-content leading-none tabular-nums">
          {Math.round(clamped)}%
        </span>
        {label ? (
          <span className="mt-0.5 max-w-[80%] truncate text-[10px] text-content-muted">{label}</span>
        ) : null}
      </div>
    </div>
  )
}
