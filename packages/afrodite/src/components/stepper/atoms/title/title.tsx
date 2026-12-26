import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('text-sm transition-colors', {
  variants: {
    status: {
      completed: 'font-medium text-content',
      current: 'font-semibold text-content',
      upcoming: 'font-medium text-content-subtle',
    },
  },
  defaultVariants: { status: 'upcoming' },
})

export type StepperTitleProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

export const StepperTitle: FC<StepperTitleProps> = ({ children, className, status, ...rest }) => (
  <span {...rest} data-tag={tags.title} className={cn(variants({ status }), className)}>
    {children}
  </span>
)
