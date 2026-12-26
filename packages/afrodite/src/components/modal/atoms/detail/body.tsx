import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-h-0 flex-1 space-y-3 overflow-y-auto p-6',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDetailBodyProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const ModalDetailBody: FC<ModalDetailBodyProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.detail.body} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
