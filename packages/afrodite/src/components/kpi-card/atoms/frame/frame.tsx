import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // `h-full`: quando a grade estica o card (KPIs 2×2 ao lado de um gráfico),
      // o número continua centrado na área e o rótulo continua no pé — as
      // posições absolutas medem o miolo, e o miolo passa a medir o card.
      standard: 'relative h-full min-h-19',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardFrameProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** O miolo do card: referência das posições absolutas de rótulo, valor e explicação. */
export const KpiCardFrame: FC<KpiCardFrameProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.frame} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
