import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-w-0 break-words font-semibold text-lg text-content leading-7',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToastTitleProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

export const ToastTitle: FC<ToastTitleProps> = ({ children, className, variant, ...rest }) => (
  <p {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
