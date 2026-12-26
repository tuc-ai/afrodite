import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LiHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'contents',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToastItemProps = LiHTMLAttributes<HTMLLIElement> & VariantProps<typeof variants>

export const ToastItem: FC<ToastItemProps> = ({ children, className, variant, ...rest }) => (
  <li {...rest} data-tag={tags.item} className={cn(variants({ variant }), className)}>
    {children}
  </li>
)
