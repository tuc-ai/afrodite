import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldControlProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Contêiner posicionado do campo — referência do `Trailing`. */
export const TextFieldControl: FC<TextFieldControlProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.control} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
