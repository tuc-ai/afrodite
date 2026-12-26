import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-xs text-content-muted',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type TextFieldHintProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

/** Texto de ajuda — o `id` dele entra no `aria-describedby` do campo. */
export const TextFieldHint: FC<TextFieldHintProps> = ({ children, className, variant, ...rest }) => (
  <p {...rest} data-tag={tags.hint} className={cn(variants({ variant }), className)}>
    {children}
  </p>
)
