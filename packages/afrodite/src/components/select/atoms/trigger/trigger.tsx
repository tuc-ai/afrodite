'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { useSelect } from '../../hooks/context.select.hook.tsx'
import { tags } from '../../props.ts'

export const selectTriggerVariants = cva(
  [
    'flex w-full cursor-pointer items-center gap-2 rounded-md border bg-surface text-left text-content',
    'transition-[border-color,box-shadow] duration-(--duration-fast)',
    'disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:opacity-60',
  ],
  {
    variants: {
      // Color is not the only channel: `aria-invalid` is what the screen reader announces.
      invalid: {
        true: 'border-danger',
        false: 'border-border enabled:hover:border-border-strong',
      },
      density: {
        comfortable: 'h-11 px-4 text-sm',
        compact: 'h-10 px-3 text-sm',
      },
      // `inline`: o valor de uma linha rótulo | valor. Sem moldura em repouso;
      // o fundo no hover e o anel de foco mostram que é editável. A margem
      // negativa mantém o texto alinhado aos valores somente leitura.
      appearance: {
        boxed: '',
        inline: [
          'group/trigger -mx-1.5 h-8 w-[calc(100%+--spacing(3))] bg-transparent px-1.5',
          'transition-[border-color,box-shadow,background-color] enabled:hover:bg-surface-sunken',
          'disabled:cursor-default disabled:bg-transparent disabled:opacity-100',
        ],
      },
    },
    compoundVariants: [
      { appearance: 'inline', invalid: false, class: 'border-transparent enabled:hover:border-transparent' },
    ],
    defaultVariants: { invalid: false, density: 'comfortable', appearance: 'boxed' },
  },
)

/** Eixos do gatilho (`invalid`, `density`, `appearance`) — o `Select.Root` também os recebe e os repassa pelo contexto. */
export type SelectTriggerVariants = VariantProps<typeof selectTriggerVariants>

export type SelectTriggerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'onKeyDown' | 'onKeyUp' | 'onBlur'
> &
  SelectTriggerVariants

/**
 * O gatilho visível: um `combobox` que mantém o foco (a opção ativa vai por
 * `aria-activedescendant`) e recebe `id` e os `aria-*` do `Select.Root`, então
 * o `<label htmlFor>` de quem chama segue nomeando o campo. `invalid`/`density`/`appearance`
 * por prop vencem os do `Root`.
 */
export const SelectTrigger: FC<SelectTriggerProps> = ({
  children,
  className,
  invalid,
  density,
  appearance,
  ...rest
}) => {
  const {
    triggerRef,
    triggerId,
    listboxId,
    optionId,
    open,
    active,
    invalid: contextInvalid,
    density: contextDensity,
    appearance: contextAppearance,
    disabled,
    required,
    ariaDescribedBy,
    ariaLabel,
    ariaLabelledBy,
    onTriggerClick,
    onTriggerKeyDown,
    onTriggerKeyUp,
    onTriggerBlur,
  } = useSelect()

  const isInvalid = invalid ?? contextInvalid

  return (
    <button
      {...rest}
      ref={triggerRef}
      id={triggerId}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? listboxId : undefined}
      aria-activedescendant={open ? optionId(active) : undefined}
      aria-invalid={isInvalid || undefined}
      aria-describedby={ariaDescribedBy}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-required={required || undefined}
      disabled={disabled}
      onClick={onTriggerClick}
      onKeyDown={onTriggerKeyDown}
      // Firefox fires Space's click on `keyup` even when `keydown` was prevented.
      onKeyUp={onTriggerKeyUp}
      onBlur={onTriggerBlur}
      data-tag={tags.trigger}
      className={cn(
        selectTriggerVariants({
          invalid: isInvalid,
          density: density ?? contextDensity,
          appearance: appearance ?? contextAppearance,
        }),
        className,
      )}
    >
      {children}
    </button>
  )
}
