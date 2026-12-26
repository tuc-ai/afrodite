import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogFooterProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const AlertDialogFooter: FC<AlertDialogFooterProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.footer} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
