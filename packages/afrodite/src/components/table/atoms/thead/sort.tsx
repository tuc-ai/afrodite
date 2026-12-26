import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { ArrowDown, ArrowUp, ChevronsUpDown } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

export type TableSortDirection = 'asc' | 'desc' | undefined

/** The value of `aria-sort` for the header cell around a `Table.Header.Sort`. */
export const ariaSort = (direction: TableSortDirection) =>
  direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none'

export type TableHeaderSortProps = ButtonHTMLAttributes<HTMLButtonElement> & { direction: TableSortDirection }

/** Column title that sorts. Controlled: the cell around it takes `aria-sort={ariaSort(direction)}`. */
export const TableHeaderSort: FC<TableHeaderSortProps> = ({ children, className, direction, ...rest }) => {
  const Icon = direction === 'asc' ? ArrowUp : direction === 'desc' ? ArrowDown : ChevronsUpDown
  return (
    <button
      type="button"
      {...rest}
      data-tag={tags.header.sort}
      className={cn(
        '-mx-2 -my-1.5 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 [font:inherit] uppercase tracking-[inherit] hover:bg-surface-hover',
        className,
      )}
    >
      {children}
      <Icon className={cn('size-3.5', direction ? 'text-accent' : 'text-content-subtle')} />
    </button>
  )
}
