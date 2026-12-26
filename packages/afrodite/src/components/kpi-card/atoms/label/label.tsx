import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'absolute inset-x-0 bottom-0 truncate font-medium text-[12px] text-content-muted leading-tight',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type KpiCardLabelProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Rótulo no pé do card, quando não há explicação (com ela, o rótulo vai dentro do `KpiCard.Details`). */
export const KpiCardLabel: FC<KpiCardLabelProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.label} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
