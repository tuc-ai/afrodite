import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-sm font-medium text-content',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CheckboxLabelProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

export const CheckboxLabel: FC<CheckboxLabelProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.label} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
