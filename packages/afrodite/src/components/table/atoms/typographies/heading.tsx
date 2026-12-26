import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type TableTypographyHeadingProps = ComponentPropsWithoutRef<'span'>

export const TableTypographyHeading: FC<TableTypographyHeadingProps> = ({ className, ...props }) => (
  <span
    {...props}
    data-tag={tags.typography.heading}
    className={cn('font-semibold text-content-muted text-xs uppercase leading-none tracking-wide', className)}
  />
)
