'use client'

import type { CSSProperties, FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import type { IconComponent } from '../../../icon/index.tsx'
import { Tooltip } from '../../../tooltip/index.tsx'
import { tags } from '../../props.ts'

export type ChartLegendItem = {
  key: string
  label: string
  color: string
  /**
   * Texto de apoio do rótulo (ex.: a descrição de um código de infração).
   * Na pílula sai truncado numa linha, em cor mais fraca; o texto inteiro
   * aparece no balão ao passar o mouse — a legenda fica compacta sem perder
   * a informação.
   */
  description?: string
  /** Valor já formatado (contagem, BRL, %…). */
  value?: string
  /** Apoio discreto ao lado do valor (ex.: o percentual da fatia). */
  hint?: string
  icon?: IconComponent
}

export type ChartLegendProps = Omit<HTMLAttributes<HTMLUListElement>, 'children'> & {
  items: ChartLegendItem[]
  hoveredKey?: string | null
  onHover?: (key: string | null) => void
  /**
   * `center` (padrão) e `start` agrupam as pílulas; `between` as distribui pela
   * largura toda — a primeira encosta na borda esquerda e a última na direita,
   * alinhadas ao título e ao controle do card.
   */
  align?: 'start' | 'center' | 'between'
  /**
   * `inline` (padrão) põe as pílulas lado a lado e quebra onde a largura
   * acabar. `grid` fixa DUAS por linha, com o valor numa segunda linha sob o
   * rótulo: para legendas cujo valor é longo (moeda) num card estreito, em que
   * a quebra natural deixava um item sozinho numa linha e três na outra.
   * No `grid`, `align` não se aplica — as colunas já alinham os itens.
   */
  layout?: 'inline' | 'grid'
  /**
   * Só no `inline`: fixa N colunas de largura igual, e as pílulas preenchem
   * linha a linha — seis itens em `3` dão DUAS linhas de TRÊS, com as colunas
   * alinhadas. A descrição ocupa o que sobra da célula (em vez do teto fixo) e
   * `align` não se aplica. Sem isso, `flex-wrap` + `between` quebrava em 4 + 2,
   * com os dois de baixo jogados nas bordas.
   */
  columns?: number
}

const ALIGN_CLASS: Record<NonNullable<ChartLegendProps['align']>, string> = {
  start: 'justify-start',
  center: 'justify-center',
  between: 'justify-between',
}

/**
 * Legenda inline minimalista: bolinha da série + rótulo em cor secundária +
 * valor em destaque (+ apoio discreto), com respiro generoso entre itens e
 * quebra de linha natural. Sem caixinha nem borda — o dado é o protagonista;
 * a identidade nunca fica só na cor (o rótulo e o valor acompanham sempre).
 * Hover no item destaca a série correspondente no gráfico (via `onHover`) e,
 * quando há `description`, abre um balão com o texto completo por cima da
 * legenda — a pílula em si nunca passa de uma linha.
 *
 * A cor de cada série chega em runtime: vai para `--chart-color` e a classe
 * `bg-(--chart-color)` a lê.
 */
export const ChartLegend: FC<ChartLegendProps> = ({
  className,
  items,
  hoveredKey = null,
  onHover,
  align = 'center',
  layout = 'inline',
  columns,
  style,
  ...rest
}) => {
  const grid = layout === 'grid'
  const columned = !grid && columns !== undefined && columns > 0

  return (
    <ul
      {...rest}
      style={
        columned
          ? ({ ...style, '--legend-columns': `repeat(${columns}, minmax(0, 1fr))` } as CSSProperties)
          : style
      }
      data-tag={tags.legend}
      className={cn(
        grid
          ? 'grid grid-cols-2 gap-x-6 gap-y-3'
          : columned
            ? 'grid grid-cols-(--legend-columns) gap-x-6 gap-y-2'
            : ['flex flex-wrap gap-x-4 gap-y-2', ALIGN_CLASS[align]],
        className,
      )}
    >
      {items.map((item) => {
        const Icon = item.icon
        const swatchStyle = { '--chart-color': item.color } as CSSProperties
        const body = grid ? (
          // Duas linhas: bolinha + rótulo em cima, valor + apoio embaixo, recuado
          // para alinhar com o rótulo (bolinha de 8px + vão de 6px = `pl-3.5`).
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="flex min-w-0 items-center gap-1.5">
              <span
                className="size-2 shrink-0 rounded-full bg-(--chart-color)"
                style={swatchStyle}
                aria-hidden
              />
              {Icon ? <Icon className="size-3.5 shrink-0 text-content-muted" aria-hidden /> : null}
              <span className="truncate text-content-muted">{item.label}</span>
            </span>
            {item.value !== undefined || item.hint !== undefined ? (
              <span className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 pl-3.5">
                {item.value !== undefined ? (
                  <span className="font-semibold text-content text-sm tabular-nums">{item.value}</span>
                ) : null}
                {item.hint !== undefined ? (
                  <span className="text-content-subtle tabular-nums">{item.hint}</span>
                ) : null}
              </span>
            ) : null}
          </span>
        ) : (
          <span className="flex min-w-0 items-start gap-1.5">
            {/* `mt-1.5` + `items-start`: com rótulo de duas linhas a bolinha fica
                alinhada à primeira linha, não flutuando no meio do parágrafo. */}
            <span
              className="mt-1.5 size-2 shrink-0 self-start rounded-full bg-(--chart-color)"
              style={swatchStyle}
              aria-hidden
            />
            {Icon ? <Icon className="size-3.5 text-content-muted" aria-hidden /> : null}
            <span className={cn('text-content-muted', item.description && 'whitespace-nowrap')}>
              {item.label}
            </span>
            {item.description ? (
              // Uma linha só, cortada pela largura. Em colunas, ocupa o resto da
              // célula; solta, tem teto fixo (menor em card de meia coluna,
              // `@max-2xl`). Em card de celular só o rótulo fica. O balão traz
              // o texto inteiro.
              <span
                className={cn(
                  'truncate text-content-subtle @max-md:hidden',
                  columned ? 'min-w-0 flex-1' : 'max-w-40 @max-2xl:max-w-20',
                )}
              >
                · {item.description}
              </span>
            ) : null}
            {item.value !== undefined ? (
              <span className="font-semibold text-content tabular-nums">{item.value}</span>
            ) : null}
            {item.hint !== undefined ? (
              <span className="text-content-subtle tabular-nums">{item.hint}</span>
            ) : null}
          </span>
        )

        return (
          <li
            key={item.key}
            onMouseEnter={onHover ? () => onHover(item.key) : undefined}
            onMouseLeave={onHover ? () => onHover(null) : undefined}
            className={cn(
              'flex min-w-0 cursor-default items-start text-xs leading-5 transition-opacity duration-(--duration-base) motion-reduce:transition-none',
              hoveredKey && hoveredKey !== item.key ? 'opacity-40' : 'opacity-100',
            )}
          >
            {item.description ? (
              <Tooltip.Root
                anchorClassName={columned ? 'min-w-0 flex-1' : undefined}
                content={
                  <span className="flex items-start gap-1.5">
                    <span
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-(--chart-color)"
                      style={swatchStyle}
                      aria-hidden
                    />
                    <span>
                      <strong className="font-semibold">{item.label}</strong> · {item.description}
                    </span>
                  </span>
                }
              >
                {body}
              </Tooltip.Root>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ul>
  )
}
