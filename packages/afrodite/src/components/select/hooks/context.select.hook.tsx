'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'
import type { SelectStateValue } from './state.select.hook.ts'

const Context = createContext<SelectStateValue | null>(null)

export const SelectProvider: FC<{ value: SelectStateValue; children: ReactNode }> = ({ value, children }) => (
  <Context.Provider value={value}>{children}</Context.Provider>
)

/** Estado do `Select.Root` — ids, refs, opção ativa e handlers do gatilho e das opções. */
export const useSelect = (): SelectStateValue => {
  const value = useContext(Context)
  if (!value) throw new Error('[Select] useSelect precisa estar dentro de <Select.Root>.')
  return value
}
