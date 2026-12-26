'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useSelect } from '../../hooks/context.select.hook.tsx'
import { tags } from '../../props.ts'
import { SelectOptionItem } from '../option/option.tsx'

/** Seven and a half rows of 40px plus the panel's padding: the half row shows that it scrolls. */
const LIST_MAX_HEIGHT = 308

const variants = cva('', {
  variants: {
    variant: {
      standard: 'overlay w-max max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain p-1',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SelectListboxProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export const SelectListbox: FC<SelectListboxProps> = ({ children, className, variant, ...rest }) => {
  const { open, layerRef, listboxId, triggerId, style, width, maxHeight, options } = useSelect()

  if (!open) return null

  return (
    // Focus stays on the trigger: a prevented `mousedown` stops the panel from stealing it.
    <div
      {...rest}
      ref={layerRef}
      popover="manual"
      id={listboxId}
      role="listbox"
      aria-labelledby={triggerId}
      tabIndex={-1}
      onMouseDown={(event) => event.preventDefault()}
      style={{
        ...style,
        minWidth: width,
        maxHeight: Math.min(maxHeight ?? LIST_MAX_HEIGHT, LIST_MAX_HEIGHT),
      }}
      data-tag={tags.listbox}
      className={cn(variants({ variant }), className)}
    >
      {children ?? options.map((option, index) => <SelectOptionItem key={option.value} index={index} />)}
    </div>
  )
}
