'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { type FieldOrientation, fieldRowVariants } from '../../../text-field/index.tsx'
import { ComboboxProvider } from '../../hooks/context.combobox.hook.tsx'
import { type ComboboxStateProps, useComboboxState } from '../../hooks/state.combobox.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative flex min-w-0 flex-col gap-1.5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ComboboxRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'id' | 'onChange' | 'defaultValue'> &
  VariantProps<typeof variants> &
  ComboboxStateProps & {
    /** `horizontal`: rótulo à esquerda, campo e erro à direita. */
    orientation?: FieldOrientation
  }

export const ComboboxRoot: FC<ComboboxRootProps> = ({
  children,
  className,
  variant,
  id,
  label,
  options,
  onSearch,
  selected,
  value,
  onChange,
  multiple,
  labels,
  placeholder,
  minQueryLength,
  debounceMs,
  disabled,
  required,
  clearable,
  error,
  hint,
  icon,
  appearance,
  trigger,
  orientation,
  ...rest
}) => {
  const state = useComboboxState({
    id,
    label,
    options,
    onSearch,
    selected,
    value,
    onChange,
    multiple,
    labels,
    placeholder,
    minQueryLength,
    debounceMs,
    disabled,
    required,
    clearable,
    error,
    hint,
    icon,
    appearance,
    trigger,
  })

  return (
    <ComboboxProvider value={state}>
      <div
        {...rest}
        data-tag={tags.root}
        className={cn(variants({ variant }), fieldRowVariants({ orientation }), className)}
      >
        {children}
      </div>
    </ComboboxProvider>
  )
}
