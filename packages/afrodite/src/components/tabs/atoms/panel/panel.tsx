'use client'

import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useTabs } from '../../hooks/context.tabs.hook.tsx'
import { tags } from '../../props.ts'

export type TabsPanelProps = HTMLAttributes<HTMLDivElement> & { value: string }

/** Hidden panels stay in the document, so forms keep what was typed and the browser can find the text. */
export const TabsPanel: FC<TabsPanelProps> = ({ children, className, value, ...rest }) => {
  const tabs = useTabs()

  return (
    <div
      {...rest}
      role="tabpanel"
      id={`${tabs.id}panel-${value}`}
      aria-labelledby={`${tabs.id}tab-${value}`}
      hidden={tabs.value !== value}
      data-tag={tags.panel}
      className={cn('pt-5', className)}
    >
      {children}
    </div>
  )
}
