import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4 md:py-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogBodyProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const ModalDialogBody: FC<ModalDialogBodyProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.dialog.body} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
