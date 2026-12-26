import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-4 rounded-md bg-danger-subtle px-3 py-2 text-danger text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogErrorProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Erro da ação, anunciado na hora (`role="alert"`). */
export const AlertDialogError: FC<AlertDialogErrorProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} role="alert" data-tag={tags.error} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
