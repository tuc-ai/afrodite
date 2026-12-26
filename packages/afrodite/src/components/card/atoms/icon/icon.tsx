import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'shrink-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CardIconProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof variants>

/** Ícone à esquerda do título, sem encolher. */
export const CardIcon: FC<CardIconProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.icon} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
