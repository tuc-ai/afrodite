'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'inline-flex h-10 cursor-pointer items-center rounded-full bg-accent px-5 font-semibold text-content-onaccent text-sm transition-colors duration-(--duration-fast) hover:bg-accent-hover',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerApplyProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants>

/** Fecha o painel (a escolha já foi emitida a cada clique). Texto: `labels.apply`. */
export const DatePickerApply: FC<DatePickerApplyProps> = ({ children, className, variant, ...rest }) => {
  const { close } = useDatePicker()

  return (
    <button
      {...rest}
      type="button"
      onClick={close}
      data-tag={tags.apply}
      className={cn(variants({ variant }), className)}
    >
      {children}
    </button>
  )
}
