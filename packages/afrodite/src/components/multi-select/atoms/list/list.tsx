'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, FieldsetHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import { tags } from '../../props.ts'
import { MultiSelectOptionItem } from '../option/option.tsx'

const variants = cva('', {
  variants: {
    variant: {
      // Cap of seven and a half rows (7.5 × 40px = 300px), as in `Select`: the
      // half row shows that it scrolls. `relative` is what keeps the absolute
      // `sr-only` inputs INSIDE the scroll area — without it, the ones below
      // the fold positioned against the panel and made it scroll too.
      standard: 'relative min-h-0 min-w-0 max-h-75 overflow-y-auto overscroll-contain',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectListProps = FieldsetHTMLAttributes<HTMLFieldSetElement> & VariantProps<typeof variants>

/** A lista rolável (a única rolagem do painel): uma checkbox por opção visível, ou o aviso de vazio. */
export const MultiSelectList: FC<MultiSelectListProps> = ({ className, variant, ...rest }) => {
  const { label, visible, labels } = useMultiSelect()

  return (
    <fieldset {...rest} data-tag={tags.list} className={cn(variants({ variant }), className)}>
      <legend className="sr-only">{label}</legend>
      {visible.length === 0 ? (
        <p className="px-3 py-4 text-center text-content-muted text-sm">{labels.empty}</p>
      ) : (
        visible.map((option) => <MultiSelectOptionItem key={option.value} option={option} />)
      )}
    </fieldset>
  )
}
