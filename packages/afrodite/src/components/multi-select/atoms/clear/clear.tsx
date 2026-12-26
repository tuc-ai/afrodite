'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: cn(
        'cursor-pointer rounded-sm font-medium text-content-muted text-sm transition-colors duration-(--duration-fast) hover:text-content',
      ),
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectClearProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants>

/** Zera a seleção de uma vez (`onChange([])`). Texto: `labels.clear`. */
export const MultiSelectClear: FC<MultiSelectClearProps> = ({ children, className, variant, ...rest }) => {
  const { clear } = useMultiSelect()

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
