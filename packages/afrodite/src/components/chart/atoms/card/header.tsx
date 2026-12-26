import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-baseline justify-between gap-2',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartCardHeaderProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Linha do cabeçalho do card: título à esquerda e meta à direita. */
export const ChartCardHeader: FC<ChartCardHeaderProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.card.header} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
