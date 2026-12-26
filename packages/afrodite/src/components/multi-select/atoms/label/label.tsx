'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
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

export type MultiSelectLabelProps = LabelHTMLAttributes<HTMLLabelElement> & VariantProps<typeof variants>

/** Rótulo do gatilho (`htmlFor` do id do gatilho). Sem `children`, usa o `label` do `Root`. */
export const MultiSelectLabel: FC<MultiSelectLabelProps> = ({ children, className, variant, ...rest }) => {
  const { triggerId, label } = useMultiSelect()

  return (
    <label
      {...rest}
      htmlFor={triggerId}
      data-tag={tags.label}
      className={cn(variants({ variant }), className)}
    >
      {children ?? label}
    </label>
  )
}
