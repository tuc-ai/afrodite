import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'group transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      hoverable: 'group transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      lift: 'group relative z-0 rounded-md transition-[scale,box-shadow] duration-(--duration-slow) ease-out hover:z-10 hover:shadow-[var(--shadow-floating),inset_0_0_0_100vmax_var(--surface-overlay)] motion-safe:hover:scale-[1.02]',
      custom: '',
      clean: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableBodyRowProps = React.HTMLAttributes<HTMLTableRowElement> & VariantProps<typeof variants>

export const TableBodyRow: React.FC<TableBodyRowProps> = ({ children, className, variant, ...rest }) => {
  return (
    <tr {...rest} data-tag={tags.body.row} className={cn(variants({ variant }), className)}>
      {children}
    </tr>
  )
}
