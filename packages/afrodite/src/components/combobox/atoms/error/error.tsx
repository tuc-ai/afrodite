'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-danger text-sm',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ComboboxErrorProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

/** A mensagem de erro do campo (`role="alert"`), referenciada pelo `aria-describedby` do campo. */
export const ComboboxError: FC<ComboboxErrorProps> = ({ className, variant, ...rest }) => {
  const { error, errorId } = useCombobox()
  if (!error) return null
  return (
    <p
      {...rest}
      id={errorId}
      role="alert"
      data-tag={tags.error}
      className={cn(variants({ variant }), className)}
    >
      {error}
    </p>
  )
}
