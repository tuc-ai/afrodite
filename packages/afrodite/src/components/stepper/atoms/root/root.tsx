import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, OlHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-start',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type StepperRootProps = OlHTMLAttributes<HTMLOListElement> & VariantProps<typeof variants>

/** Lista ordenada dos passos, lado a lado. */
export const StepperRoot: FC<StepperRootProps> = ({ children, className, variant, ...rest }) => (
  <ol {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </ol>
)
