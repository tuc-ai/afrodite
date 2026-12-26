import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-1 flex-col',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CardContentProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Corpo do cartão: ocupa a altura restante. */
export const CardContent: FC<CardContentProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
