'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { Check } from '../../../icon/index.tsx'
import type { ComboboxOption } from '../../combobox.filter.ts'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

// shrink-0: a two-line option keeps its height in the scrolling list (no overlap).
const variants = cva('shrink-0', {
  variants: {
    variant: {
      standard: cn(
        'flex min-h-10 cursor-pointer items-start gap-2.5 rounded-md px-3 py-2 text-sm',
        'aria-selected:bg-accent-subtle aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
      ),
      custom: '',
    },
    active: {
      true: 'bg-surface-hover',
      false: '',
    },
  },
  defaultVariants: { variant: 'standard', active: false },
})

export type ComboboxOptionItemProps = Omit<HTMLAttributes<HTMLDivElement>, 'id'> &
  Omit<VariantProps<typeof variants>, 'active'> & { option: ComboboxOption; index: number }

/**
 * Uma opção (`role="option"`). `mousedown` não tira o foco do campo — o
 * clique escolhe sem fechar a lista por blur; passar o mouse a torna ativa.
 */
export const ComboboxOptionItem: FC<ComboboxOptionItemProps> = ({
  className,
  variant,
  option,
  index,
  ...rest
}) => {
  const { optionId, activeIndex, setActiveIndex, isSelected, select, multiple } = useCombobox()
  const selected = isSelected(option.value)

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: o teclado é do campo, que mantém o foco (`aria-activedescendant`).
    <div
      {...rest}
      id={optionId(index)}
      role="option"
      tabIndex={-1}
      aria-selected={selected}
      aria-disabled={option.disabled || undefined}
      onMouseDown={(event) => event.preventDefault()}
      onMouseMove={() => (activeIndex === index ? undefined : setActiveIndex(index))}
      onClick={() => select(option)}
      data-tag={tags.option}
      className={cn(variants({ variant, active: activeIndex === index }), className)}
    >
      {multiple ? (
        <Check
          aria-hidden="true"
          className={cn('mt-0.5 size-4 shrink-0 text-accent', !selected && 'invisible')}
        />
      ) : null}
      {option.leading ? (
        <span aria-hidden="true" className="-my-0.5 flex shrink-0">
          {option.leading}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-col">
        <span className={cn('break-words text-content', option.description && 'font-medium')}>
          {option.label}
        </span>
        {option.description ? <span className="text-content-muted text-xs">{option.description}</span> : null}
      </span>
    </div>
  )
}
