import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type TableTypographyTextProps = ComponentPropsWithoutRef<'span'>

export const TableTypographyText: FC<TableTypographyTextProps> = ({ className, ...props }) => (
  <span
    {...props}
    data-tag={tags.typography.text}
    className={cn('block max-w-full truncate text-content text-sm leading-snug', className)}
  />
)
