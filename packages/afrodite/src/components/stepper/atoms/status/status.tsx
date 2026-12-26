import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('inline-flex items-center gap-1.5 text-xs')

const dotVariants = cva('size-1.5 rounded-full', {
  variants: {
    status: {
      completed: 'bg-accent',
      current: 'bg-accent',
      upcoming: 'bg-border-strong',
    },
  },
  defaultVariants: { status: 'upcoming' },
})

const statusTextVariants = cva('', {
  variants: {
    status: {
      completed: 'text-accent',
      current: 'font-medium text-accent',
      upcoming: 'text-content-subtle',
    },
  },
  defaultVariants: { status: 'upcoming' },
})

export type StepperStatusProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof dotVariants>

export const StepperStatus: FC<StepperStatusProps> = ({ children, className, status, ...rest }) => (
  <span {...rest} data-tag={tags.status} className={cn(variants(), className)}>
    <span className={dotVariants({ status })} />
    <span className={statusTextVariants({ status })}>{children}</span>
  </span>
)
