'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { type FieldOrientation, fieldRowVariants } from '../../../text-field/index.tsx'
import { MultiSelectProvider } from '../../hooks/context.multi-select.hook.tsx'
import { type MultiSelectStateProps, useMultiSelectState } from '../../hooks/state.multi-select.hook.ts'
import { tags } from '../../props.ts'

export type { MultiSelectLabels, MultiSelectOption } from '../../hooks/state.multi-select.hook.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative min-w-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'id' | 'onChange' | 'defaultValue'> &
  VariantProps<typeof variants> &
  MultiSelectStateProps & {
    /** `horizontal`: rótulo à esquerda, gatilho à direita; o painel ancora na linha inteira. */
    orientation?: FieldOrientation
  }

/**
 * **One scroll only** — the list's; search and footer stay fixed and the
 * panel itself does not scroll.
 *
 * A selected value that is not among the options (an old link, an option that
 * left the aggregate) **stays visible and clearable**: it becomes an option
 * labeled with its own value, instead of vanishing and staying stuck in the URL.
 */
export const MultiSelectRoot: FC<MultiSelectRootProps> = ({
  children,
  className,
  variant,
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  locale,
  labels,
  searchable,
  orientation,
  ...rest
}) => {
  const state = useMultiSelectState({
    id,
    label,
    placeholder,
    options,
    value,
    onChange,
    locale,
    labels,
    searchable,
  })

  return (
    <MultiSelectProvider value={state}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: only intercepts Escape bubbling from the trigger and the panel; no action of its own. */}
      <div
        {...rest}
        ref={state.anchorRef}
        onKeyDown={state.onRootKeyDown}
        data-tag={tags.root}
        className={cn(variants({ variant }), fieldRowVariants({ orientation }), className)}
      >
        {children}
      </div>
    </MultiSelectProvider>
  )
}
