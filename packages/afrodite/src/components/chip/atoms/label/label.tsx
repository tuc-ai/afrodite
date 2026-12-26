import type { ComponentPropsWithoutRef, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export type ChipLabelProps = ComponentPropsWithoutRef<'span'>

/** Rótulo principal de um chip composto (dentro de `Chip.Content`). */
export const ChipLabel: FC<ChipLabelProps> = ({ children, className, ...rest }) => (
  <span {...rest} data-tag={tags.label} className={cn(className)}>
    {children}
  </span>
)
