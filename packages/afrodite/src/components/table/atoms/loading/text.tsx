import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type TableLoadingTextProps = ComponentPropsWithoutRef<'span'>

export const TableLoadingText: FC<TableLoadingTextProps> = ({ className, ...props }) => (
  <span {...props} data-tag={tags.loading.text} className={cn('text-content-muted text-sm', className)} />
)
