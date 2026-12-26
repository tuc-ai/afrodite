'use client'

import { createContext, type FC, type ReactNode, useContext } from 'react'
import type { OtpInputStateValue } from './state.otp-input.hook.ts'

const Context = createContext<OtpInputStateValue | null>(null)

export const OtpInputProvider: FC<{ value: OtpInputStateValue; children: ReactNode }> = ({
  value,
  children,
}) => <Context.Provider value={value}>{children}</Context.Provider>

/** Estado do `OtpInput.Root` — dígitos, refs e handlers de cada caixa. */
export const useOtpInput = (): OtpInputStateValue => {
  const value = useContext(Context)
  if (!value) throw new Error('[OtpInput] useOtpInput precisa estar dentro de <OtpInput.Root>.')
  return value
}
