'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import { tags } from '../../props.ts'
import { MultiSelectClear } from '../clear/clear.tsx'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        '-mx-1 -mb-1 mt-1 flex shrink-0 items-center justify-between gap-3 border-border border-t px-4 py-2',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectFooterProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Rodapé fixo do painel, só com seleção: "N selecionados" + limpar. `children`
 * substitui esse conteúdo padrão.
 */
export const MultiSelectFooter: FC<MultiSelectFooterProps> = ({ children, className, variant, ...rest }) => {
  const { value, labels } = useMultiSelect()

  if (value.length === 0) return null

  return (
    <div {...rest} data-tag={tags.footer} className={cn(variants({ variant }), className)}>
      {children ?? (
        <>
          <span className="text-content-muted text-xs tabular-nums">{labels.selected(value.length)}</span>
          <MultiSelectClear>{labels.clear}</MultiSelectClear>
        </>
      )}
    </div>
  )
}
