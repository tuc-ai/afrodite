import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva(
  'relative z-10 flex size-11 shrink-0 items-center justify-center transition-[border-radius,background-color,border-color,color,box-shadow] duration-(--duration-base) ease-out',
  {
    variants: {
      status: {
        completed: 'rounded-full bg-accent-subtle text-accent-subtle-content',
        // Mesmo tom do passo concluído; o anel diferencia o passo atual.
        current: 'rounded-lg bg-accent-subtle text-accent-subtle-content ring-4 ring-accent-subtle/40',
        upcoming: 'rounded-full border border-border bg-surface text-content-subtle',
      },
    },
    defaultVariants: { status: 'upcoming' },
  },
)

export type StepperCircleProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Círculo do passo — leva o ícone; forma e tom dizem o estado. */
export const StepperCircle: FC<StepperCircleProps> = ({ children, className, status, ...rest }) => (
  <span {...rest} data-tag={tags.circle} className={cn(variants({ status }), className)}>
    {children}
  </span>
)
