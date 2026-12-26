'use client'

import type { ComponentProps, FC, ReactNode } from 'react'
import { SelectProvider } from '../../hooks/context.select.hook.tsx'
import { useSelectState } from '../../hooks/state.select.hook.ts'
import { tags } from '../../props.ts'
import type { SelectTriggerVariants } from '../trigger/trigger.tsx'

/** `disabled`: shown, announced, never chosen; keyboard and typeahead skip it. */
export type SelectOption = { label: string; value: string; disabled?: boolean }

export type SelectRootProps = Omit<ComponentProps<'select'>, 'children' | 'multiple' | 'size' | 'className'> &
  SelectTriggerVariants & {
    options: readonly SelectOption[]
    placeholder?: string
    /** Composição visível: `Select.Trigger` (com `Value`/`Icon`) e `Select.Listbox`. */
    children: ReactNode
  }

/**
 * The native `<select>` popup is drawn by the OS: it ignores radius, spacing,
 * and theme tokens, and in the dark theme it becomes a gray list.
 *
 * **It is still a `<select>` inside.** A hidden native holds the value and
 * receives `name`, `ref`, `onChange`, and `onBlur` — so `{...register('x')}`,
 * `FormData`, and `onChange={(e) => e.target.value}` keep working. The visible
 * trigger is a `combobox` that keeps focus (the active option goes through
 * `aria-activedescendant`) and receives `id`, `className`, and the `aria-*`,
 * so the caller's `<label htmlFor>` still names the field. Escape closes
 * without propagating (it does not take the surrounding drawer down).
 *
 * O `Root` não tem elemento visível próprio (Fragment): renderiza o nativo,
 * o `Provider` e os filhos. `className` vai no `Select.Trigger`.
 */
export const SelectRoot: FC<SelectRootProps> = (props) => {
  const {
    children,
    options,
    placeholder,
    invalid: _invalid,
    density: _density,
    appearance: _appearance,
    id: _id,
    disabled,
    value,
    defaultValue,
    onChange: _onChange,
    ref: _ref,
    'aria-describedby': _ariaDescribedBy,
    'aria-label': _ariaLabel,
    'aria-labelledby': _ariaLabelledBy,
    ...rest
  } = props
  const state = useSelectState(props)

  return (
    <SelectProvider value={state}>
      <select
        {...rest}
        ref={state.bindSelect}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        onChange={state.onNativeChange}
        aria-hidden="true"
        tabIndex={-1}
        data-tag={tags.native}
        className="sr-only"
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>

      {children}
    </SelectProvider>
  )
}
