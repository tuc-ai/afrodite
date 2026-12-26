import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'inline-flex min-w-0 items-center gap-2',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ButtonTextProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof variants>

/** Rótulo do botão (texto + ícone lado a lado, encolhe sem estourar). */
export const ButtonText: FC<ButtonTextProps> = ({ children, className, variant, ...rest }) => (
  <span {...rest} data-tag={tags.text} className={cn(variants({ variant }), className)}>
    {children}
  </span>
)
