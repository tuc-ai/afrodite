import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: '',
      bordered: 'border-t',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

type TableFooterRootProps = React.HTMLAttributes<HTMLTableSectionElement> & VariantProps<typeof variants>

export const TableFooterRoot: React.FC<TableFooterRootProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  return (
    <tfoot {...rest} data-tag={tags.footer.root} className={cn(variants({ variant }), className)}>
      {children}
    </tfoot>
  )
}
