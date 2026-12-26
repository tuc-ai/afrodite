import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'h-auto min-w-0 whitespace-nowrap p-6 text-left align-middle text-xs font-semibold uppercase leading-none text-content-muted',
      // `px-4` é o MESMO do corpo comfortable — rótulo desalinhado da coluna é
      // pior que qualquer estética. `text-content` cheio: sobre a faixa
      // `surface-strong` o rótulo é o TÍTULO da coluna, não texto de apoio —
      // muted aqui lia como desabilitado. Caixa alta + `tracking-wider` seguem
      // fazendo a diferenciação de forma, e `py-4` dá altura de faixa.
      comfortable:
        'h-auto min-w-0 whitespace-nowrap px-4 py-4 text-left align-middle font-semibold text-content text-xs uppercase leading-none tracking-wider',
      compact:
        'h-7 min-w-0 whitespace-nowrap px-2.5 pt-0 pb-2 text-left align-middle font-normal text-content-muted text-xs leading-none first:pl-3 last:pr-3',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableHeaderCellProps = React.ThHTMLAttributes<HTMLTableCellElement> &
  VariantProps<typeof variants>

export const TableHeaderCell: React.FC<TableHeaderCellProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  return (
    <th {...rest} data-tag={tags.header.cell} className={cn(variants({ variant }), className)}>
      {children}
    </th>
  )
}
