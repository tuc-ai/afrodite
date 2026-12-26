import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      // Alone, the message is the headline; under a `Toast.Title` it turns muted.
      // Structural CSS instead of a sibling prop.
      standard:
        'line-clamp-3 min-w-0 break-words text-content leading-5 [&:not(:first-child)]:mt-1 [&:not(:first-child)]:text-content-muted',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToastMessageProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

export const ToastMessage: FC<ToastMessageProps> = ({ children, className, variant, ...rest }) => (
  <p {...rest} data-tag={tags.message} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
