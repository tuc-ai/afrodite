import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'absolute inset-y-0 right-1 flex items-center',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldTrailingProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Controle DENTRO do campo (mostrar senha, limpar, unidade). Vem depois do
 * input na ordem do DOM — e portanto na ordem de foco.
 */
export const TextFieldTrailing: FC<TextFieldTrailingProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.trailing} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
