'use client'

import { cva } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useSelect } from '../../hooks/context.select.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva(
  [
    'flex h-10 cursor-pointer items-center justify-between gap-3 rounded-md px-3 font-medium text-sm',
    'transition-colors duration-(--duration-fast)',
  ],
  {
    variants: {
      selected: {
        true: 'bg-accent text-content-onaccent',
        false: 'text-content',
      },
      active: {
        true: '',
        false: '',
      },
      disabled: {
        true: 'cursor-not-allowed text-content-subtle',
        false: '',
      },
    },
    compoundVariants: [
      { active: true, selected: true, class: 'bg-accent-hover' },
      { active: true, selected: false, disabled: false, class: 'bg-surface-hover' },
    ],
    defaultVariants: { selected: false, active: false, disabled: false },
  },
)

export type SelectOptionItemProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Posição da opção em `options` do `Select.Root`. */
  index: number
}

/** Uma opção da lista. O foco fica no gatilho; a ativa é anunciada por `aria-activedescendant`. */
export const SelectOptionItem: FC<SelectOptionItemProps> = ({ className, index, ...rest }) => {
  const { options, selectedIndex, active, optionRefs, optionId, setActive, setKeyboard, choose } = useSelect()
  const option = options[index]
  if (!option) return null

  const isSelected = index === selectedIndex
  const isActive = index === active
  const isDisabled = Boolean(option.disabled)

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard is handled on the combobox, which keeps focus (`aria-activedescendant`).
    <div
      {...rest}
      ref={(element) => {
        optionRefs.current[index] = element
      }}
      id={optionId(index)}
      role="option"
      tabIndex={-1}
      aria-selected={isSelected}
      aria-disabled={isDisabled || undefined}
      onMouseMove={() => {
        if (isDisabled) return
        setActive(index)
        setKeyboard(false)
      }}
      onClick={() => {
        if (!isDisabled) choose(index)
      }}
      data-tag={tags.option}
      className={cn(variants({ selected: isSelected, active: isActive, disabled: isDisabled }), className)}
    >
      <span className="truncate">{option.label}</span>
    </div>
  )
}
