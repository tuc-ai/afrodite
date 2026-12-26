'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { useToggleGroup } from '../../hooks/context.toggle-group.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: [
        'flex h-full min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap px-3',
        'font-medium text-content-muted text-sm transition-colors duration-(--duration-fast) hover:bg-surface-hover',
        '[&:not(:first-child)]:border-border [&:not(:first-child)]:border-l',
        'has-checked:bg-accent-subtle has-checked:font-semibold has-checked:text-accent-subtle-content',
        'has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-55',
      ],
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ToggleGroupItemProps = VariantProps<typeof variants> & {
  value: string
  children: ReactNode
  disabled?: boolean
  'aria-label'?: string
  className?: string
}

/** One segment: a `<label>` around a visually hidden native radio, so click, arrows and form reset all work. */
export const ToggleGroupItem: FC<ToggleGroupItemProps> = ({
  value,
  children,
  disabled,
  variant,
  className,
  'aria-label': ariaLabel,
}) => {
  const group = useToggleGroup()

  return (
    <label data-tag={tags.item} className={cn(variants({ variant }), className)}>
      <input
        type="radio"
        className="sr-only"
        name={group.name}
        value={value}
        checked={group.value === value}
        disabled={group.disabled || disabled}
        aria-label={ariaLabel}
        onChange={() => group.onValueChange(value)}
      />
      {children}
    </label>
  )
}
