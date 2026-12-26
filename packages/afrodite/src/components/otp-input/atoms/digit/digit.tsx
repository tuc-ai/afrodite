'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, InputHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useOtpInput } from '../../hooks/context.otp-input.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'h-12 w-12 min-w-0 rounded-md border border-border bg-surface text-center font-medium text-content text-xl',
        'transition-colors duration-(--duration-fast)',
        'disabled:cursor-not-allowed disabled:opacity-50',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type OtpInputDigitProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'maxLength' | 'type'
> &
  VariantProps<typeof variants> & {
    /** Posição da caixa (0-based). */
    index: number
    label: string
  }

/** Uma caixa do código: valor, foco e teclado vêm do `OtpInput.Root`. */
export const OtpInputDigit: FC<OtpInputDigitProps> = ({ className, variant, index, label, ...rest }) => {
  const { digits, disabled, autoFocus, register, handleChange, handleKeyDown, handlePaste } = useOtpInput()

  return (
    <input
      {...rest}
      ref={register(index)}
      type="text"
      inputMode="numeric"
      autoComplete={index === 0 ? 'one-time-code' : 'off'}
      maxLength={1}
      value={digits[index] ?? ''}
      disabled={disabled}
      // biome-ignore lint/a11y/noAutofocus: focar a primeira caixa do OTP é a UX esperada
      autoFocus={autoFocus && index === 0}
      aria-label={label}
      onChange={(event) => handleChange(index, event.target.value)}
      onKeyDown={(event) => handleKeyDown(index, event)}
      onPaste={handlePaste}
      data-tag={tags.digit}
      className={cn(variants({ variant }), className)}
    />
  )
}
