import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

export const NoticeCardTitle: FC<HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className,
  ...rest
}) => (
  <p
    {...rest}
    data-tag={tags.title}
    className={cn('font-semibold text-(--notice-title) text-base tracking-tight', className)}
  >
    {children}
  </p>
)
