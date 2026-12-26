'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, FieldsetHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { OtpInputProvider } from '../../hooks/context.otp-input.hook.tsx'
import { useOtpInputState } from '../../hooks/state.otp-input.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex min-w-0 gap-2 border-0 p-0 sm:gap-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type OtpInputRootProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> &
  VariantProps<typeof variants> & {
    value: string
    onChange: (value: string) => void
    length?: number
    disabled?: boolean
    autoFocus?: boolean
    label: string
    children: ReactNode
  }

/** Código de uso único segmentado (uma caixa por dígito) com auto-avanço e colagem. */
export const OtpInputRoot: FC<OtpInputRootProps> = ({
  children,
  className,
  variant,
  value,
  onChange,
  length,
  disabled,
  autoFocus,
  label,
  ...rest
}) => {
  const state = useOtpInputState({ value, onChange, length, disabled, autoFocus })

  return (
    <OtpInputProvider value={state}>
      <fieldset
        {...rest}
        aria-label={label}
        data-tag={tags.root}
        className={cn(variants({ variant }), className)}
      >
        {children}
      </fieldset>
    </OtpInputProvider>
  )
}
