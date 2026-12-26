import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type TableTypographyLabelProps = ComponentPropsWithoutRef<'span'>

export const TableTypographyLabel: FC<TableTypographyLabelProps> = ({ className, ...props }) => (
  <span
    {...props}
    data-tag={tags.typography.label}
    className={cn('font-normal text-content-muted text-xs leading-none', className)}
  />
)
