import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-bold text-content-muted text-xs uppercase tracking-[0.24em]',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement> & VariantProps<typeof variants>

/** Título do cartão: rótulo curto em caixa alta. */
export const CardTitle: FC<CardTitleProps> = ({ children, className, variant, ...rest }) => (
  <h3 {...rest} data-tag={tags.title} className={cn(variants({ variant }), className)}>
    {children}
  </h3>
)
