import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-content-muted text-xs tabular-nums group-data-[size=lg]/rating:text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type RatingCountProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

export const RatingCount: FC<RatingCountProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.count} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
