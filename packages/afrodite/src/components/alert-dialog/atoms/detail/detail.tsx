import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-5 rounded-md border border-border bg-surface-sunken p-4',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type AlertDialogDetailProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Bloco opcional com o que será afetado (ex.: o nome do item). */
export const AlertDialogDetail: FC<AlertDialogDetailProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.detail} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
