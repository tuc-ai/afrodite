import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'transition-colors',
      hoverable: 'transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableHeaderRowProps = React.HTMLAttributes<HTMLTableRowElement> & VariantProps<typeof variants>

export const TableHeaderRow: React.FC<TableHeaderRowProps> = ({ children, className, variant, ...rest }) => {
  return (
    <tr {...rest} data-tag={tags.header.row} className={cn(variants({ variant }), className)}>
      {children}
    </tr>
  )
}
