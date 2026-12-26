import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDetailGridProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const ModalDetailGrid: FC<ModalDetailGridProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.detail.grid} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
