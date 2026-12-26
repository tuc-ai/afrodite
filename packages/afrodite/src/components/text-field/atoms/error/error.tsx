import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-xs text-danger',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldErrorProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

export const TextFieldError: FC<TextFieldErrorProps> = ({ children, className, variant, ...rest }) => (
  <p {...rest} role="alert" data-tag={tags.error} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
