import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-1.5 min-w-0 truncate text-content-muted text-xs leading-4',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToastContextProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

export const ToastContext: FC<ToastContextProps> = ({ children, className, variant, ...rest }) => (
  <p {...rest} data-tag={tags.context} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
