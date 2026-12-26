import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-content-muted text-xs',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type ChartCardMetaProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Texto/nó auxiliar à direita do título (período, total etc.). */
export const ChartCardMeta: FC<ChartCardMetaProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.card.meta} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
