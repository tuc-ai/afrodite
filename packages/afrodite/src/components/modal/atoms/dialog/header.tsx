import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex shrink-0 items-start justify-between gap-4 border-border border-b px-6 py-5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ModalDialogHeaderProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

export const ModalDialogHeader: FC<ModalDialogHeaderProps> = ({ children, className, variant, ...rest }) => (
  <header {...rest} data-tag={tags.dialog.header} className={cn(variants({ variant }), className)}>
    {children}
  </header>
)
