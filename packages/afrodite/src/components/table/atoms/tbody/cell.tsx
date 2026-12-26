import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, TdHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'min-w-0 break-words bg-transparent p-6 align-middle text-content text-sm leading-snug transition-colors',
      comfortable:
        'min-w-0 break-words bg-transparent px-4 py-3 align-middle text-content text-sm leading-snug transition-colors',
      compact:
        'h-10 min-w-0 break-words bg-surface px-2.5 py-2 align-middle text-content text-xs leading-snug transition-colors first:rounded-l-md first:pl-3 last:rounded-r-md last:pr-3 group-hover:bg-surface-hover',
      clean: '',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableBodyCellProps = TdHTMLAttributes<HTMLTableCellElement> & VariantProps<typeof variants>

/**
 * Não existe variante de estado (vazio, sem resultado): esse estado é o
 * `Table.Feedback.State`, fora do `<table>`. Uma célula `colSpan` com todas as
 * colunas cria colunas fantasma quando parte delas some por breakpoint.
 */
export const TableBodyCell: FC<TableBodyCellProps> = ({ children, className, variant, ...rest }) => (
  <td {...rest} data-tag={tags.body.cell} className={cn(variants({ variant }), className)}>
    {children}
  </td>
)
