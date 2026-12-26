'use client'

import type { VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronDown, X } from '../../../icon/index.tsx'
import { selectTriggerVariants } from '../../../select/atoms/trigger/trigger.tsx'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'

const hiddenAtRest =
  'opacity-0 pointer-coarse:opacity-100 group-hover/trigger:opacity-100 group-focus-within/trigger:opacity-100'

export type ComboboxTriggerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'type' | 'onClick' | 'onKeyDown'
> &
  Pick<VariantProps<typeof selectTriggerVariants>, 'density'>

/**
 * O gatilho de `trigger="select"`: um botão com a cara do `Select.Trigger` que mostra os
 * escolhidos ("Corrida, Ciclismo") ou o placeholder esmaecido e abre o painel com a busca
 * (clique, Enter, Espaço ou setas). Nome = rótulo + valor (`aria-labelledby`); o "x" de
 * limpar fica fora do botão, à direita, antes do chevron.
 */
export const ComboboxTrigger: FC<ComboboxTriggerProps> = ({ className, density, ...rest }) => {
  const {
    anchorRef,
    triggerRef,
    inputId,
    labelId,
    listId,
    open,
    openList,
    close,
    selectedOptions,
    clear,
    clearable,
    labels,
    placeholder,
    disabled,
    error,
    describedBy,
    appearance,
  } = useCombobox()
  const inline = appearance === 'inline'
  const empty = selectedOptions.length === 0
  const showClear = clearable && !empty && !disabled
  const valueId = `${inputId}-value`

  return (
    <div ref={anchorRef} className={cn('relative flex min-w-0 items-center', inline && 'group/trigger')}>
      <button
        {...rest}
        ref={triggerRef}
        id={inputId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : openList())}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
          event.preventDefault()
          openList()
        }}
        data-tag={tags.trigger}
        className={cn(
          selectTriggerVariants({ invalid: Boolean(error), density, appearance }),
          showClear && 'pr-16',
          className,
        )}
      >
        <span id={valueId} className={cn('min-w-0 flex-1 truncate', empty && 'text-content-subtle')}>
          {empty ? placeholder : selectedOptions.map((option) => option.label).join(', ')}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-content-muted transition-transform duration-(--duration-base) ease-out',
            open && 'rotate-180',
            inline && 'transition-[rotate,opacity]',
            inline && disabled && 'hidden',
            inline && !open && hiddenAtRest,
          )}
        />
      </button>
      {showClear ? (
        <button
          type="button"
          onClick={clear}
          aria-label={labels.clear}
          title={labels.clear}
          className={cn(
            'absolute right-8 flex size-6 cursor-pointer items-center justify-center rounded text-content-muted hover:bg-surface-hover hover:text-content',
            inline && !open && hiddenAtRest,
          )}
        >
          <X aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}
