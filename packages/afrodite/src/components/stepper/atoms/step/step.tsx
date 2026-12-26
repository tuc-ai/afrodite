import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LiHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type StepperStepStatus = 'completed' | 'current' | 'upcoming'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative flex flex-1 flex-col items-center',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type StepperStepProps = LiHTMLAttributes<HTMLLIElement> &
  VariantProps<typeof variants> & {
    status: StepperStepStatus
  }

/** Um passo: conectores, círculo e corpo (título + status) centrados na coluna. */
export const StepperStep: FC<StepperStepProps> = ({ children, className, variant, status, ...rest }) => (
  <li {...rest} data-status={status} data-tag={tags.step} className={cn(variants({ variant }), className)}>
    {children}
  </li>
)
