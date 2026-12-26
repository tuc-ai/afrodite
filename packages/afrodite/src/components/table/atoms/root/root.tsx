import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      /** Larga: colunas de largura mínima e rolagem horizontal no `Scroll`. */
      standard: 'w-full min-w-280 table-fixed border-collapse border-0 bg-transparent text-left',
      /** Cabe na largura disponível — colunas se escondem por breakpoint. */
      fluid: 'w-full table-fixed border-collapse border-0 bg-transparent text-left',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableRootProps = HTMLAttributes<HTMLTableElement> & VariantProps<typeof variants>

export const TableRoot: FC<TableRootProps> = ({ children, className, variant, ...rest }) => (
  <table {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </table>
)
