import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col leading-tight',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ChipContentProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

/** Coluna do rótulo composto: `Chip.Label` em cima, `Chip.Detail` embaixo. */
export const ChipContent: FC<ChipContentProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
