'use client'

import { createContext, type FC, type ReactNode, type RefObject, useContext } from 'react'

export type DrawerContextValue = {
  open: boolean
  onClose: () => void
  /** `id` do `Drawer.Title` — o `aria-labelledby` do `Drawer.Panel`. */
  titleId: string
  panelRef: RefObject<HTMLDivElement | null>
}

const DrawerContext = createContext<DrawerContextValue | null>(null)

export const DrawerProvider: FC<{ value: DrawerContextValue; children: ReactNode }> = ({
  value,
  children,
}) => <DrawerContext.Provider value={value}>{children}</DrawerContext.Provider>

/** Estado do `Drawer.Root` — aberto, fechar, id do título e ref do painel. */
export const useDrawer = (): DrawerContextValue => {
  const value = useContext(DrawerContext)
  if (!value) throw new Error('[Drawer] useDrawer precisa estar dentro de <Drawer.Root>.')
  return value
}
