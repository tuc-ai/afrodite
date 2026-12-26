'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { ToggleGroupContext } from '../../hooks/context.toggle-group.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex h-10 w-full overflow-hidden rounded-xl border border-border bg-surface',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToggleGroupRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> &
  VariantProps<typeof variants> & {
    /** Radio group name; unique per form. */
    name: string
    value: string
    onValueChange: (value: string) => void
    disabled?: boolean
  }

/**
 * Single-select segmented control. Native radios inside: arrows move and select, Tab enters on the checked one,
 * the screen reader says "radio, 2 of 5". Name it with `aria-label` or `aria-labelledby`.
 */
export const ToggleGroupRoot: FC<ToggleGroupRootProps> = ({
  name,
  value,
  onValueChange,
  disabled,
  variant,
  className,
  children,
  ...rest
}) => (
  <ToggleGroupContext.Provider value={{ name, value, onValueChange, disabled }}>
    <div
      {...rest}
      role="radiogroup"
      aria-disabled={disabled || undefined}
      data-tag={tags.root}
      className={cn(variants({ variant }), className)}
    >
      {children}
    </div>
  </ToggleGroupContext.Provider>
)
