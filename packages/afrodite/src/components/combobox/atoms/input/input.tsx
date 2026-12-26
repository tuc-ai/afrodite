'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronDown, X } from '../../../icon/index.tsx'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: cn(
        'flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-md border bg-surface px-2.5 py-1.5 text-sm',
        'transition-colors duration-(--duration-fast)',
      ),
      custom: '',
    },
    invalid: {
      true: 'border-danger',
      false: 'border-border hover:border-border-strong',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-50',
      false: '',
    },
    // `inline`: sem borda nem fundo em repouso, fundo só no hover; o erro mantém a borda de perigo.
    appearance: {
      boxed: '',
      inline:
        'group/trigger -mx-1.5 min-h-8 w-[calc(100%+--spacing(3))] bg-transparent px-1.5 py-0 hover:bg-surface-sunken',
    },
  },
  compoundVariants: [
    { appearance: 'inline', invalid: false, class: 'border-transparent hover:border-transparent' },
    { appearance: 'inline', disabled: true, class: 'cursor-default opacity-100 hover:bg-transparent' },
  ],
  defaultVariants: { variant: 'standard', invalid: false, disabled: false, appearance: 'boxed' },
})

export type ComboboxInputProps = HTMLAttributes<HTMLDivElement> &
  Omit<VariantProps<typeof variants>, 'invalid' | 'disabled' | 'appearance'>

/**
 * O campo: os escolhidos (múltiplo, cada um com "x"; único, o `leading` da opção), o `<input role="combobox">`
 * - o foco nunca sai dele; a opção ativa é anunciada por
 * `aria-activedescendant` - e, à direita, limpar (com valor ou texto) e o chevron.
 * With `icon`, the icon leads and the chevron is dropped: the field reads as a search.
 */
export const ComboboxInput: FC<ComboboxInputProps> = ({ className, variant, ...rest }) => {
  const {
    anchorRef,
    inputRef,
    inputId,
    listId,
    open,
    openList,
    inputValue,
    onInputChange,
    onKeyDown,
    activeOptionId,
    describedBy,
    selectedOptions,
    remove,
    clear,
    clearable,
    multiple,
    labels,
    placeholder,
    disabled,
    required,
    error,
    icon,
    query,
    appearance,
  } = useCombobox()
  const inline = appearance === 'inline'

  return (
    <div
      {...rest}
      ref={anchorRef}
      data-tag={tags.input}
      className={cn(variants({ variant, invalid: Boolean(error), disabled, appearance }), className)}
    >
      {multiple ? (
        selectedOptions.map((option) => (
          <span
            key={option.value}
            data-tag={tags.tag}
            className="inline-flex max-w-full items-center gap-1 rounded-full bg-accent-subtle py-0.5 pr-1 pl-2.5 font-medium text-accent-subtle-content text-xs"
          >
            <span className="truncate">{option.label}</span>
            <button
              type="button"
              disabled={disabled}
              onClick={() => remove(option.value)}
              aria-label={labels.remove(option.label)}
              className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full hover:bg-surface-hover"
            >
              <X aria-hidden="true" className="size-3" />
            </button>
          </span>
        ))
      ) : selectedOptions[0]?.leading ? (
        <span aria-hidden="true" className="flex shrink-0">
          {selectedOptions[0].leading}
        </span>
      ) : icon ? (
        <span aria-hidden="true" className="flex shrink-0 text-content-muted">
          {icon}
        </span>
      ) : null}
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeOptionId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        disabled={disabled}
        value={inputValue}
        placeholder={multiple && selectedOptions.length ? undefined : placeholder}
        onChange={onInputChange}
        onKeyDown={onKeyDown}
        onClick={openList}
        onFocus={openList}
        className={cn(
          'h-8 min-w-24 flex-1 bg-transparent text-content outline-none placeholder:text-content-subtle disabled:cursor-not-allowed',
          inline && 'disabled:cursor-default',
        )}
      />
      {clearable && (selectedOptions.length > 0 || query !== '') && !disabled ? (
        <button
          type="button"
          onClick={clear}
          aria-label={labels.clear}
          className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-content-muted hover:bg-surface-hover"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
      {icon ? null : (
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-content-muted transition-transform duration-(--duration-fast)',
            open && 'rotate-180',
            inline && 'transition-[rotate,opacity]',
            inline &&
              !open &&
              'opacity-0 pointer-coarse:opacity-100 group-focus-within/trigger:opacity-100 group-hover/trigger:opacity-100',
            inline && disabled && 'hidden',
          )}
        />
      )}
    </div>
  )
}
