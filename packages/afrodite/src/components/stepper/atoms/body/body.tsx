import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-3 flex flex-col items-center gap-1 text-center',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type StepperBodyProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Título + status abaixo do círculo. */
export const StepperBody: FC<StepperBodyProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.body} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
