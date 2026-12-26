'use client'

import { type ClipboardEvent, type KeyboardEvent, useRef } from 'react'

export type OtpInputStateProps = {
  value: string
  onChange: (value: string) => void
  length?: number
  disabled?: boolean
  autoFocus?: boolean
}

export type OtpInputStateValue = {
  digits: string[]
  length: number
  disabled?: boolean
  autoFocus?: boolean
  /** Ref callback da caixa `index` — o auto-avanço e a colagem focam por ela. */
  register: (index: number) => (element: HTMLInputElement | null) => void
  handleChange: (index: number, raw: string) => void
  handleKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void
  handlePaste: (event: ClipboardEvent<HTMLInputElement>) => void
}

/** Estado do código segmentado: dígitos, refs por caixa, auto-avanço, setas e colagem. */
export const useOtpInputState = ({
  value,
  onChange,
  length = 6,
  disabled,
  autoFocus,
}: OtpInputStateProps): OtpInputStateValue => {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length }, (_, index) => value[index] ?? '')

  const setAt = (index: number, char: string) => {
    const next = digits.slice()
    next[index] = char
    onChange(next.join('').slice(0, length))
  }

  const handleChange = (index: number, raw: string) => {
    const char = raw.replace(/\D/g, '').slice(-1)
    setAt(index, char)
    if (char && index < length - 1) refs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus()
    if (event.key === 'ArrowRight' && index < length - 1) refs.current[index + 1]?.focus()
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (!pasted) return
    onChange(pasted)
    refs.current[Math.min(pasted.length, length - 1)]?.focus()
  }

  const register = (index: number) => (element: HTMLInputElement | null) => {
    refs.current[index] = element
  }

  return { digits, length, disabled, autoFocus, register, handleChange, handleKeyDown, handlePaste }
}
