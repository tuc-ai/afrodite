'use client'

import { cva } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { useTabs } from '../../hooks/context.tabs.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap font-medium text-content-muted text-sm',
    'transition-colors duration-(--duration-fast) disabled:cursor-not-allowed disabled:opacity-55',
  ],
  {
    variants: {
      appearance: {
        underline: [
          'h-11 border-transparent border-b-2 px-4 hover:border-border-strong hover:text-content',
          'aria-selected:border-accent aria-selected:text-content',
        ],
        pill: [
          'h-9 rounded-full border border-border bg-surface px-4 hover:bg-surface-hover hover:text-content',
          'aria-selected:border-accent aria-selected:bg-accent-subtle aria-selected:text-accent-subtle-content',
        ],
      },
    },
  },
)

export type TabsTabProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & { value: string }

export const TabsTab: FC<TabsTabProps> = ({ children, className, value, onClick, ...rest }) => {
  const tabs = useTabs()
  const selected = tabs.value === value

  return (
    <button
      {...rest}
      type="button"
      role="tab"
      id={`${tabs.id}tab-${value}`}
      aria-selected={selected}
      aria-controls={`${tabs.id}panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) tabs.onValueChange(value)
      }}
      data-tag={tags.tab}
      className={cn(variants({ appearance: tabs.appearance }), className)}
    >
      {children}
    </button>
  )
}
