'use client'

import { createContext, useContext } from 'react'

export type ToggleGroupContextValue = {
  name: string
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
}

export const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null)

export const useToggleGroup = () => {
  const context = useContext(ToggleGroupContext)
  if (!context) throw new Error('ToggleGroup.Item must be inside ToggleGroup.Root')
  return context
}
