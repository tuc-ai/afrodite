import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/** `@container`: o número herói se dimensiona em `cqw`, pela largura do card (ver `kpi-card.hero.ts`). */
const variants = cva(
  '@container relative min-h-29.5 rounded-xl border border-border bg-(--surface-card) p-5 shadow-(--shadow-card)',
  {
    variants: {
      /** O card inteiro é alvo de um `KpiCard.Link` esticado. */
      interactive: {
        true: 'transition-[border-color,box-shadow] duration-(--duration-fast) hover:border-accent',
        false: '',
      },
      /** O recorte que o card aplica já está ativo: borda de destaque. */
      active: {
        true: 'border-accent ring-1 ring-accent',
        false: '',
      },
    },
    defaultVariants: {
      interactive: false,
      active: false,
    },
  },
)

export type KpiCardRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** A superfície do indicador. */
export const KpiCardRoot: FC<KpiCardRootProps> = ({ children, className, interactive, active, ...rest }) => (
  <div
    {...rest}
    data-active={active ? 'true' : undefined}
    data-tag={tags.root}
    className={cn(variants({ interactive, active }), className)}
  >
    {children}
  </div>
)
