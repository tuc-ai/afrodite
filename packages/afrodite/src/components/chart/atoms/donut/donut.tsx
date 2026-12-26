'use client'

import { type CSSProperties, type FC, type HTMLAttributes, useState } from 'react'
import { cn } from '../../../../cn.ts'
import { wedgePath } from '../../chart.math.ts'
import { chartColor, formatChartValue } from '../../chart.palette.ts'
import { tags } from '../../props.ts'
import { ChartLegend, type ChartLegendItem } from '../legend/legend.tsx'

export type SliceDatum = {
  key: string
  label: string
  value: number
  /** Fixe a cor quando a entidade já tem cor canônica no produto (status etc.). */
  color?: string
  icon?: ChartLegendItem['icon']
}

export type ChartDonutProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  data: SliceDatum[]
  /**
   * `donut` (padrão) mostra o total no furo, só o número: legenda no furo não
   * cabe em rosca pequena e o título do card já diz o que se conta.
   * `pie` é a fatia cheia.
   */
  variant?: 'donut' | 'pie'
  formatValue?: (value: number) => string
  /** Diâmetro em px. */
  size?: number
  legend?: boolean
}

const VIEW = 200
/** Vão entre fatias na cor da superfície (skill dataviz: gap entre fills). */
const GAP_DEG = 2
/** Espessura do anel, em unidades do viewBox — 13% do diâmetro em qualquer `size`. */
const RING = 26
/** Maior varredura de uma fatia: 360° exatos produzem um arco degenerado (início = fim). */
const FULL_SWEEP = 359.99
/** Teto do número central, em px. Sem piso: um piso fixo estourava o furo na rosca de 96px. */
const CENTER_MAX_PX = 28
/** Largura média de um dígito tabular em negrito, em `em`. */
const DIGIT_EM = 0.6
/** Quanto do diâmetro do furo o número pode ocupar — o resto é respiro até o anel. */
const CENTER_FIT = 0.78

/** Diâmetro do furo como fração do diâmetro da rosca. */
const HOLE_RATIO = ((VIEW / 2 - 4 - RING) * 2) / VIEW

/**
 * O corpo do número central cabe no FURO, não num tamanho fixo: com `size`
 * pequeno (a rosca ao lado de uma legenda num card de altura fixa) os 28px de
 * "57.937" passavam por cima do anel. O corpo sai em `cqw` (1% da largura da
 * rosca, que é `@container`) dividido pelo número de caracteres, só com teto
 * - o mesmo raciocínio do herói do `KpiCard`. Em `cqw`, e não em px a partir
 * de `size`, porque a rosca pode ENCOLHER por flex (`max-w-full`) e o número
 * precisa encolher junto.
 */
function centerFontSize(text: string): string {
  const cqw = ((HOLE_RATIO * CENTER_FIT) / (Math.max(text.length, 1) * DIGIT_EM)) * 100
  return `min(${cqw.toFixed(2)}cqw, ${CENTER_MAX_PX}px)`
}

/** O % do hover: metade do corpo de "100%", com teto de 12px - cabe sob o número em qualquer diâmetro. */
const CENTER_PERCENT_SIZE = `min(${(((HOLE_RATIO * CENTER_FIT) / (4 * DIGIT_EM)) * 50).toFixed(2)}cqw, 12px)`

/**
 * Pizza/Donut. Fatias com vão na cor da superfície, hover destaca a fatia e leva contagem + % ao
 * centro; o rótulo da fatia fica na legenda e no `<title>`, nunca no furo. Identidade nunca só
 * pela cor (legenda em pílulas com valor + `<title>` por fatia).
 */
export const ChartDonut: FC<ChartDonutProps> = ({
  className,
  data,
  variant = 'donut',
  formatValue = formatChartValue,
  size = 208,
  legend = true,
  ...rest
}) => {
  const [hovered, setHovered] = useState<string | null>(null)

  const slices = data.filter((item) => item.value > 0)
  const total = slices.reduce((sum, item) => sum + item.value, 0)
  const gap = slices.length > 1 ? GAP_DEG : 0
  const isDonut = variant === 'donut'
  const radius = VIEW / 2 - 4
  const holeRadius = isDonut ? radius - RING : 0

  let cursor = 0
  const wedges = slices.map((slice, index) => {
    const sweep = (slice.value / total) * 360
    const wedge = {
      ...slice,
      fill: chartColor(index, slice.color),
      // Uma fatia só varre 360°: o arco começaria e terminaria no mesmo ponto e
      // o SVG não desenha nada — a rosca sumia com um provedor único. O teto de
      // 359,99° deixa o anel fechado a olho e o caminho válido.
      path: wedgePath(
        VIEW / 2,
        VIEW / 2,
        radius,
        cursor + gap / 2,
        cursor + Math.min(Math.max(sweep - gap / 2, 0.5), FULL_SWEEP),
      ),
    }
    cursor += sweep
    return wedge
  })

  const hoveredSlice = hovered ? wedges.find((wedge) => wedge.key === hovered) : null

  if (total === 0) return null

  // Um corpo só para repouso e hover — trocar o tamanho a cada fatia faria o centro pulsar.
  const centerValueStyle = {
    '--center-size': centerFontSize(formatValue(total)),
    '--center-percent-size': CENTER_PERCENT_SIZE,
  } as CSSProperties

  return (
    <div
      {...rest}
      data-tag={tags.donut}
      className={cn('flex min-w-0 flex-col items-center gap-4', className)}
    >
      {/* `size` é o diâmetro NATURAL; `max-w-full` + `aspect-square` deixam a rosca
          encolher quando o pai (flex) não tem largura — o SVG e o centro (em `cqw`)
          acompanham. Quem não quer que ela encolha passa `shrink-0`. */}
      <div
        className="@container relative aspect-square w-(--donut-size) max-w-full"
        style={{ '--donut-size': `${size}px` } as CSSProperties}
      >
        <svg
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          className="size-full"
          role="img"
          aria-label={slices.map((slice) => `${slice.label}: ${formatValue(slice.value)}`).join(', ')}
        >
          {wedges.map((wedge) => (
            // biome-ignore lint/a11y/noStaticElementInteractions: hover só destaca a fatia (decorativo); identidade fica na legenda e no <title>
            <path
              key={wedge.key}
              d={wedge.path}
              fill={wedge.fill}
              className="origin-center transition-[opacity,transform] duration-(--duration-base) motion-reduce:transition-none"
              style={{
                opacity: hovered && hovered !== wedge.key ? 0.25 : 1,
                transform: hovered === wedge.key ? 'scale(1.04)' : undefined,
              }}
              onMouseEnter={() => setHovered(wedge.key)}
              onMouseLeave={() => setHovered(null)}
            >
              <title>{`${wedge.label}: ${formatValue(wedge.value)}`}</title>
            </path>
          ))}
          {isDonut ? <circle cx={VIEW / 2} cy={VIEW / 2} r={holeRadius} fill="var(--surface-card)" /> : null}
        </svg>

        {isDonut ? (
          <div
            data-slot="donut-hole"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-[12cqw] text-center"
            style={centerValueStyle}
          >
            <span className="font-bold text-(length:--center-size) text-content leading-none tabular-nums">
              {formatValue(hoveredSlice ? hoveredSlice.value : total)}
            </span>
            {hoveredSlice ? (
              <span className="mt-1 flex items-center gap-1 font-semibold text-(length:--center-percent-size) text-content-muted leading-none tabular-nums">
                <span
                  className="size-1.5 shrink-0 rounded-full bg-(--chart-color)"
                  style={{ '--chart-color': hoveredSlice.fill } as CSSProperties}
                  aria-hidden
                />
                {Math.round((hoveredSlice.value / total) * 100)}%
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {legend ? (
        <ChartLegend
          items={wedges.map((wedge) => ({
            key: wedge.key,
            label: wedge.label,
            color: wedge.fill,
            value: formatValue(wedge.value),
            icon: wedge.icon,
          }))}
          hoveredKey={hovered}
          onHover={setHovered}
        />
      ) : null}
    </div>
  )
}
