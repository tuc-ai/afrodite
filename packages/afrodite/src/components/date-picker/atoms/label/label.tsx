'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mb-1.5 block font-medium text-content text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerLabelProps = LabelHTMLAttributes<HTMLLabelElement> & VariantProps<typeof variants>

/** Rótulo do gatilho (`htmlFor` do id do `Root`). Sem `children`, usa o `label` do `Root`; sem os dois, nada. */
export const DatePickerLabel: FC<DatePickerLabelProps> = ({ children, className, variant, ...rest }) => {
  const { id, label } = useDatePicker()
  const content = children ?? label
  if (!content) return null

  return (
    <label {...rest} htmlFor={id} data-tag={tags.label} className={cn(variants({ variant }), className)}>
      {content}
    </label>
  )
}
