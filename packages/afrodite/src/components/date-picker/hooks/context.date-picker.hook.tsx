'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'
import type { DatePickerStateValue } from './state.date-picker.hook.ts'

const Context = createContext<DatePickerStateValue | null>(null)

export const DatePickerProvider: FC<{ value: DatePickerStateValue; children: ReactNode }> = ({
  value,
  children,
}) => <Context.Provider value={value}>{children}</Context.Provider>

/** Estado do `DatePicker.Root` — aberto, mês em vista, seleção e ações. */
export const useDatePicker = (): DatePickerStateValue => {
  const value = useContext(Context)
  if (!value) throw new Error('[DatePicker] useDatePicker precisa estar dentro de <DatePicker.Root>.')
  return value
}
