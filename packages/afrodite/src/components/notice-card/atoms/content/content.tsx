import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/** Coluna de título, texto e ações (botões, chips), ao lado do desenho. */
export const NoticeCardContent: FC<HTMLAttributes<HTMLDivElement>> = ({ children, className, ...rest }) => (
  <div {...rest} data-tag={tags.content} className={cn('flex min-w-0 flex-1 flex-col gap-1.5', className)}>
    {children}
  </div>
)
