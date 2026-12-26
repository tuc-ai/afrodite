import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-baseline justify-between gap-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldHeaderProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Linha do rótulo — o rótulo à esquerda e, opcionalmente, uma ação alinhada à direita. */
export const TextFieldHeader: FC<TextFieldHeaderProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.header} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
