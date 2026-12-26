import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-3 flex items-center justify-between border-border border-t pt-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerFooterProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Rodapé do painel: limpar à esquerda, aplicar à direita. */
export const DatePickerFooter: FC<DatePickerFooterProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.footer} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
