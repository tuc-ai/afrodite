'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { polarPoint } from '../../chart.math.ts'
import { CHART_GRID, chartColor, formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'
import { ChartLegend } from '../legend/legend.tsx'

export type RadarSeries = {
  key: string
  label: string
  /** Um valor por eixo, na mesma ordem de `axes`. */
  values: number[]
  color?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col items-center gap-4',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartRadarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
  VariantProps<typeof variants> & {
    axes: string[]
    series: RadarSeries[]
    /** Teto da escala (default: máximo entre os valores). */
    max?: number
    formatValue?: (value: number) => string
    /** Diâmetro em px. */
    size?: number
  }

const VIEW = 240
const CENTER = VIEW / 2
const RADIUS = 86
const GRID_LEVELS = [0.25, 0.5, 0.75, 1]

/**
 * Radar multi-série: grade poligonal recessiva, polígonos com preenchimento translúcido e
 * vértices marcados; legenda em pílulas com hover.
 */
export const ChartRadar: FC<ChartRadarProps> = ({
  className,
  variant,
  axes,
  series,
  max,
  formatValue = formatChartValue,
  size = 240,
  ...rest
}) => {
  const [hovered, setHovered] = useState<string | null>(null)

  const axisCount = axes.length
  if (axisCount < 3 || series.length === 0) return null

  const scaleMax = max ?? Math.max(...series.flatMap((item) => item.values), 1)
  const angleOf = (index: number) => (360 / axisCount) * index

  const gridPolygons = GRID_LEVELS.map((level) =>
    axes
      .map((_, index) => {
        const point = polarPoint(CENTER, CENTER, RADIUS * level, angleOf(index))
        return `${point.x},${point.y}`
      })
      .join(' '),
  )

  const shapes = series.map((item, seriesIndex) => {
    const points = item.values.map((value, index) =>
      polarPoint(CENTER, CENTER, (Math.max(value, 0) / scaleMax) * RADIUS, angleOf(index)),
    )
    return {
      ...item,
      fill: chartColor(seriesIndex, item.color),
      polygon: points.map((point) => `${point.x},${point.y}`).join(' '),
      points,
    }
  })

  return (
    <div {...rest} data-tag={tags.radar} className={cn(variants({ variant }), className)}>
      <svg
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label={shapes
          .map((shape) => `${shape.label}: ${shape.values.map((entry) => formatValue(entry)).join(', ')}`)
          .join('; ')}
      >
        {gridPolygons.map((polygon) => (
          <polygon key={polygon} points={polygon} fill="none" stroke={CHART_GRID} strokeWidth={1} />
        ))}
        {axes.map((axis, index) => {
          const end = polarPoint(CENTER, CENTER, RADIUS, angleOf(index))
          const labelPoint = polarPoint(CENTER, CENTER, RADIUS + 14, angleOf(index))
          return (
            <g key={axis}>
              <line x1={CENTER} y1={CENTER} x2={end.x} y2={end.y} stroke={CHART_GRID} strokeWidth={1} />
              <text
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-content-muted text-[10px]"
              >
                {axis}
              </text>
            </g>
          )
        })}

        {shapes.map((shape) => (
          <g
            key={shape.key}
            className="transition-opacity duration-(--duration-base) motion-reduce:transition-none"
            style={{ opacity: hovered && hovered !== shape.key ? 0.15 : 1 }}
          >
            <polygon points={shape.polygon} fill={shape.fill} opacity={0.16} />
            <polygon
              points={shape.polygon}
              fill="none"
              stroke={shape.fill}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {shape.points.map((point, index) => (
              <circle
                key={axes[index]}
                cx={point.x}
                cy={point.y}
                r={3}
                fill={shape.fill}
                stroke="var(--surface-card)"
                strokeWidth={1.5}
              >
                <title>{`${shape.label} · ${axes[index]}: ${formatValue(shape.values[index] ?? 0)}`}</title>
              </circle>
            ))}
          </g>
        ))}
      </svg>

      {series.length > 1 ? (
        <ChartLegend
          items={shapes.map((shape) => ({ key: shape.key, label: shape.label, color: shape.fill }))}
          hoveredKey={hovered}
          onHover={setHovered}
        />
      ) : null}
    </div>
  )
}
