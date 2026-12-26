import { cva, type VariantProps } from 'class-variance-authority'
import type { CSSProperties, FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type ChartTooltipRow = {
  label: string
  /** Apoio do rótulo (ex.: descrição do código) — em cor mais fraca, depois do rótulo. */
  description?: string
  /** Valor já formatado. */
  value: string
  color?: string
}

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'pointer-events-none flex w-max max-w-xs flex-col gap-1 rounded-xl bg-(--surface-overlay) px-3 py-2 text-xs shadow-(--shadow-overlay) ring-1 ring-border',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartTooltipProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> &
  VariantProps<typeof variants> & {
    title: ReactNode
    rows: ChartTooltipRow[]
    note?: string
  }

/**
 * Caixa de tooltip dos gráficos (o posicionamento é responsabilidade do gráfico).
 * Com várias linhas, cada rótulo fica numa linha só (cortado pela largura máxima);
 * com uma linha só — o cursor sobre UMA série — o texto quebra e sai inteiro.
 */
export const ChartTooltip: FC<ChartTooltipProps> = ({ className, variant, title, rows, note, ...rest }) => {
  const single = rows.length === 1

  return (
    <div {...rest} role="tooltip" data-tag={tags.tooltip} className={cn(variants({ variant }), className)}>
      <span className="font-semibold text-content first-letter:uppercase">{title}</span>
      {rows.map((row) => (
        <span key={row.label} className="flex items-start gap-1.5 text-content-muted">
          {row.color ? (
            <span
              className="mt-1 size-2 shrink-0 rounded-full bg-(--chart-color)"
              style={{ '--chart-color': row.color } as CSSProperties}
              aria-hidden
            />
          ) : null}
          <span className={cn('min-w-0', single ? 'whitespace-normal' : 'truncate')}>
            {row.label}
            {row.description ? <span className="text-content-subtle"> · {row.description}</span> : null}
          </span>
          <strong className="ml-auto shrink-0 pl-2 font-semibold text-content tabular-nums">
            {row.value}
          </strong>
        </span>
      ))}
      {note ? <span className="text-[11px] text-content-muted italic">{note}</span> : null}
    </div>
  )
}
