import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'rounded-xl border border-border bg-surface-raised p-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDetailCardProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const ModalDetailCard: FC<ModalDetailCardProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.detail.card} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
