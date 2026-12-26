'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { Search } from '../../../icon/index.tsx'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative mb-1 block shrink-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectSearchProps = LabelHTMLAttributes<HTMLLabelElement> & VariantProps<typeof variants>

/** Campo de busca do painel — só com `searchable` (default: a partir de 8 opções). */
export const MultiSelectSearch: FC<MultiSelectSearchProps> = ({ className, variant, ...rest }) => {
  const { searchable, query, setQuery, labels } = useMultiSelect()

  if (!searchable) return null

  return (
    <label {...rest} className={cn(variants({ variant }), className)}>
      <span className="sr-only">{labels.search}</span>
      <Search
        aria-hidden
        className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-3 size-4 text-content-muted"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder={labels.search}
        data-tag={tags.search}
        className={cn(
          'h-10 w-full rounded-md border border-border bg-surface pr-3 pl-9 text-content text-sm',
          'placeholder:text-content-subtle',
        )}
      />
    </label>
  )
}
