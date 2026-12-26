import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'divide-y divide-border text-content',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

type TableBodyRootProps = React.HTMLAttributes<HTMLTableSectionElement> & VariantProps<typeof variants>

export const TableBodyRoot: React.FC<TableBodyRootProps> = ({ children, className, variant, ...rest }) => {
  return (
    <tbody {...rest} data-tag={tags.body.root} className={cn(variants({ variant }), className)}>
      {children}
    </tbody>
  )
}
