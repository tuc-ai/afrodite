'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'
import type { ComboboxStateValue } from './state.combobox.hook.ts'

const Context = createContext<ComboboxStateValue | null>(null)

export const ComboboxProvider: FC<{ value: ComboboxStateValue; children: ReactNode }> = ({
  value,
  children,
}) => <Context.Provider value={value}>{children}</Context.Provider>

/** Estado do `Combobox.Root` — aberto, busca, opção ativa, seleção e ações. */
export const useCombobox = (): ComboboxStateValue => {
  const value = useContext(Context)
  if (!value) throw new Error('[Combobox] useCombobox precisa estar dentro de <Combobox.Root>.')
  return value
}
