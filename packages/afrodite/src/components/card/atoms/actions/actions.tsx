import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'ml-auto shrink-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type CardActionsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Ações do cabeçalho, empurradas para a direita. */
export const CardActions: FC<CardActionsProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.actions} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
