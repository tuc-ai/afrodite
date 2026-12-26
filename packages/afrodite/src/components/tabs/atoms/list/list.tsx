'use client'

import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes, KeyboardEvent } from 'react'
import { cn } from '../../../../cn.ts'
import { useTabs } from '../../hooks/context.tabs.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('flex', {
  variants: {
    appearance: {
      underline: 'gap-1 overflow-x-auto border-border border-b [scrollbar-width:none]',
      pill: 'flex-wrap gap-2',
    },
  },
})

export type TabsListProps = HTMLAttributes<HTMLDivElement> & {
  /** Accessible name of the bar. */
  label: string
}

/** One Tab stop for the whole bar; the arrows, Home and End move and select. */
export const TabsList: FC<TabsListProps> = ({ children, className, label, ...rest }) => {
  const { appearance } = useTabs()

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]:not(:disabled)')]
    const index = tabs.indexOf(document.activeElement as HTMLElement)
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (index < 0 || next === undefined) return
    event.preventDefault()
    tabs[next]?.focus()
    tabs[next]?.click()
  }

  return (
    <div
      {...rest}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      data-tag={tags.list}
      className={cn(variants({ appearance }), className)}
    >
      {children}
    </div>
  )
}
