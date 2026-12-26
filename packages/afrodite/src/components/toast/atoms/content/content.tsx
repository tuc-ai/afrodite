import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-h-16 min-w-0 flex-1 flex-col justify-center',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToastContentProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Coluna de texto do toast: título opcional, mensagem e linha de contexto opcional. */
export const ToastContent: FC<ToastContentProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.content} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
