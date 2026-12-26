import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'p-2 align-middle font-medium',
      compact: 'p-2 align-middle text-sm font-medium',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableFooterCellProps = React.TdHTMLAttributes<HTMLTableCellElement> &
  VariantProps<typeof variants>

export const TableFooterCell: React.FC<TableFooterCellProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  return (
    <td {...rest} data-tag={tags.footer.cell} className={cn(variants({ variant }), className)}>
      {children}
    </td>
  )
}
