import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'card flex flex-col gap-4 p-5',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartCardRootProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/**
 * Card padrão dos gráficos: utilitário `card` do design system (borda + raio +
 * `surface-card` + sombra que troca com o tema). O nome acessível chega por
 * `aria-label` (o consumidor passa o mesmo texto do `Chart.Card.Title`).
 */
export const ChartCardRoot: FC<ChartCardRootProps> = ({ children, className, variant, ...rest }) => (
  <section {...rest} data-tag={tags.card.root} className={cn(variants({ variant }), className)}>
    {children}
  </section>
)
