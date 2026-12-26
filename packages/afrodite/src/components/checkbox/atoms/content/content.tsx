import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-w-0 flex-col gap-0.5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CheckboxContentProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

/** Coluna de rótulo e descrição, ao lado da caixa. */
export const CheckboxContent: FC<CheckboxContentProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
