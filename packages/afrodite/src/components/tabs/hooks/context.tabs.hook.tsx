'use client'

import { createContext, use } from 'react'

export type TabsAppearance = 'underline' | 'pill'

export type TabsContextValue = {
  id: string
  value: string
  onValueChange: (value: string) => void
  appearance: TabsAppearance
}

export const TabsContext = createContext<TabsContextValue | null>(null)

export const useTabs = () => {
  const context = use(TabsContext)
  if (!context) throw new Error('[Tabs] The tab parts must be inside <Tabs.Root>.')
  return context
}
