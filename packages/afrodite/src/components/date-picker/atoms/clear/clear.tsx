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
        'cursor-pointer font-medium text-content-muted text-sm transition-colors duration-(--duration-fast) hover:text-content',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerClearProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants>

/** Limpa a seleção (`null`, ou `{ start: null, end: null }` no `range`). Texto: `labels.clear`. */
export const DatePickerClear: FC<DatePickerClearProps> = ({ children, className, variant, ...rest }) => {
  const { clear } = useDatePicker()

  return (
    <button
      {...rest}
      type="button"
      onClick={clear}
      data-tag={tags.clear}
      className={cn(variants({ variant }), className)}
    >
      {children}
    </button>
  )
}
