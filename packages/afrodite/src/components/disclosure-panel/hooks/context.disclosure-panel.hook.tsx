'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'

export type DisclosurePanelContextValue = {
  expanded: boolean
  panelId: string
  toggle: () => void
}

const DisclosurePanelContext = createContext<DisclosurePanelContextValue | null>(null)

export const DisclosurePanelProvider: FC<{ value: DisclosurePanelContextValue; children: ReactNode }> = ({
  value,
  children,
}) => <DisclosurePanelContext.Provider value={value}>{children}</DisclosurePanelContext.Provider>

/** O estado do painel mais próximo — para o gatilho (`DisclosurePanel.Toggle`) e a região. */
export const useDisclosurePanel = (): DisclosurePanelContextValue => {
  const value = useContext(DisclosurePanelContext)
  if (!value)
    throw new Error('[DisclosurePanel] useDisclosurePanel precisa estar dentro de <DisclosurePanel.Root>.')
  return value
}
