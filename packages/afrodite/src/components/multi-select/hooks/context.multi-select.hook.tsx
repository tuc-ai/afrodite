'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'
import type { MultiSelectStateValue } from './state.multi-select.hook.ts'

const Context = createContext<MultiSelectStateValue | null>(null)

export const MultiSelectProvider: FC<{ value: MultiSelectStateValue; children: ReactNode }> = ({
  value,
  children,
}) => <Context.Provider value={value}>{children}</Context.Provider>

/** Estado do `MultiSelect.Root` — aberto, busca, opções visíveis, seleção e ações. */
export const useMultiSelect = (): MultiSelectStateValue => {
  const value = useContext(Context)
  if (!value) throw new Error('[MultiSelect] useMultiSelect precisa estar dentro de <MultiSelect.Root>.')
  return value
}
