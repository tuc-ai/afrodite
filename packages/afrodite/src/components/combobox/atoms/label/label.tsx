'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-medium text-content text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ComboboxLabelProps = Omit<LabelHTMLAttributes<HTMLLabelElement>, 'htmlFor'> &
  VariantProps<typeof variants>

/** O rótulo visível, ligado ao campo (`htmlFor`); obrigatório ganha o asterisco decorativo. */
export const ComboboxLabel: FC<ComboboxLabelProps> = ({ children, className, variant, ...rest }) => {
  const { inputId, labelId, label, required } = useCombobox()
  return (
    <label
      {...rest}
      id={labelId}
      htmlFor={inputId}
      data-tag={tags.label}
      className={cn(variants({ variant }), className)}
    >
      {children ?? label}
      {required ? (
        <span aria-hidden="true" className="ml-0.5 text-danger">
          *
        </span>
      ) : null}
    </label>
  )
}
