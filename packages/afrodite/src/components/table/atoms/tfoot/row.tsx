import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'border-border border-t bg-surface-sunken transition-colors duration-(--duration-fast)',
      hoverable:
        'border-border border-t bg-surface-sunken transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableFooterRowProps = React.HTMLAttributes<HTMLTableRowElement> & VariantProps<typeof variants>

export const TableFooterRow: React.FC<TableFooterRowProps> = ({ children, className, variant, ...rest }) => {
  return (
    <tr {...rest} data-tag={tags.footer.row} className={cn(variants({ variant }), className)}>
      {children}
    </tr>
  )
}
