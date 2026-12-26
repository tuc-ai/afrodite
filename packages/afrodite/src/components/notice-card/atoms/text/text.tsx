import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/** O porquê, ou o que fazer. */
export const NoticeCardText: FC<HTMLAttributes<HTMLDivElement>> = ({ children, className, ...rest }) => (
  <div {...rest} data-tag={tags.text} className={cn('text-content-muted text-sm leading-relaxed', className)}>
    {children}
  </div>
)
