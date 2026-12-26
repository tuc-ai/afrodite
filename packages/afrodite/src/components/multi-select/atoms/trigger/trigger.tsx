'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { Chip } from '../../../chip/index.tsx'
import { ChevronDown } from '../../../icon/index.tsx'
import { Tooltip } from '../../../tooltip/index.tsx'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import { tags } from '../../props.ts'

// Invalid (`aria-invalid` on the button, the stretched one inside the chips row too): the danger border.
const variants = cva(
  'border-border hover:border-border-strong aria-invalid:border-danger has-[[aria-invalid=true]]:border-danger',
  {
    variants: {
      variant: {
        standard: cn(
          'flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-md border bg-surface px-4 text-left text-sm',
          'transition-colors duration-(--duration-fast)',
        ),
        custom: '',
      },
      // `inline`: sem borda nem fundo em repouso, fundo só no hover; desabilitado vira texto.
      appearance: {
        boxed: '',
        inline: [
          'group/trigger -mx-1.5 h-8 w-[calc(100%+--spacing(3))] bg-transparent px-1.5',
          'border-transparent hover:border-transparent enabled:hover:bg-surface-sunken disabled:cursor-default',
        ],
      },
    },
    defaultVariants: { variant: 'standard', appearance: 'boxed' },
  },
)

/**
 * The `chips` row is a `<div>`, so `enabled:` / `disabled:` never match it: the same states
 * are read from the stretched trigger button inside (`+N` is never disabled).
 */
const chipsStates = cva('', {
  variants: {
    variant: { standard: '', custom: '' },
    appearance: {
      boxed: '',
      inline: 'not-has-[button:disabled]:hover:bg-surface-sunken',
    },
  },
  defaultVariants: { variant: 'standard', appearance: 'boxed' },
})

/** Chips shown before the `+N` overflow chip. */
const MAX_CHIPS = 2

export type MultiSelectTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof variants> & {
    /**
     * Shows the selection as up to two chips plus a `+N` chip whose tooltip lists the rest,
     * instead of the summary text and count. Texts come from `labels.more` / `labels.moreLabel`.
     */
    chips?: boolean
  }

/** Gatilho do painel: resumo da seleção, contagem (com seleção) e chevron. */
export const MultiSelectTrigger: FC<MultiSelectTriggerProps> = ({
  className,
  variant,
  appearance,
  chips,
  ...rest
}) => {
  const {
    triggerId,
    open,
    setOpen,
    close,
    triggerText,
    selectedLabels,
    locale,
    labels,
    value,
    numberFormat,
  } = useMultiSelect()
  const toggle = () => (open ? close() : setOpen(true))

  const chevron = (
    <ChevronDown
      aria-hidden
      className={cn(
        'size-4.5 shrink-0 text-content-muted transition-transform duration-(--duration-fast)',
        open && 'rotate-180',
        appearance === 'inline' &&
          'transition-[rotate,opacity] group-disabled/trigger:hidden group-has-[button:disabled]/trigger:hidden',
        appearance === 'inline' &&
          !open &&
          'opacity-0 pointer-coarse:opacity-100 group-hover/trigger:opacity-100 group-focus-visible/trigger:opacity-100 group-has-[button:focus-visible]/trigger:opacity-100',
      )}
    />
  )

  if (!chips || selectedLabels.length === 0) {
    return (
      <button
        {...rest}
        id={triggerId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
        data-tag={tags.trigger}
        className={cn(variants({ variant, appearance }), className)}
      >
        <span
          className={cn('min-w-0 flex-1 truncate', value.length > 0 ? 'text-content' : 'text-content-subtle')}
        >
          {triggerText}
        </span>
        {value.length > 0 ? (
          <span className="shrink-0 rounded-full bg-accent-subtle px-2 py-0.5 font-medium text-accent-subtle-content text-xs tabular-nums">
            {numberFormat.format(value.length)}
          </span>
        ) : null}
        {chevron}
      </button>
    )
  }

  const list = new Intl.ListFormat(locale, { type: 'conjunction' })
  const hidden = selectedLabels.slice(MAX_CHIPS)
  const moreText =
    labels.more?.(hidden.length) ??
    new Intl.NumberFormat(locale, { signDisplay: 'always' }).format(hidden.length)

  // The `+N` must be focusable and a button cannot hold another: the real trigger is
  // stretched under the row (`absolute inset-0`) and `+N` sits above it as a sibling.
  return (
    <div
      className={cn(
        variants({ variant, appearance }),
        chipsStates({ variant, appearance }),
        'relative',
        className,
      )}
    >
      <button
        {...rest}
        id={triggerId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
        data-tag={tags.trigger}
        className={cn(
          'absolute inset-0 cursor-pointer rounded-[inherit]',
          appearance === 'inline' ? 'disabled:cursor-default' : 'disabled:cursor-not-allowed',
        )}
      >
        <span className="sr-only">{list.format(selectedLabels)}</span>
      </button>
      <span aria-hidden className="flex min-w-0 flex-1 items-center gap-1.5">
        {selectedLabels.slice(0, MAX_CHIPS).map((label, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: two orphans may share a label; position is the identity here.
          <Chip.Root key={index} className="min-w-0">
            <span className="truncate">{label}</span>
          </Chip.Root>
        ))}
      </span>
      {hidden.length > 0 ? (
        <Tooltip.Root content={list.format(hidden)} anchorClassName="relative shrink-0">
          <button
            type="button"
            aria-label={labels.moreLabel?.(hidden.length)}
            onClick={rest.disabled ? undefined : toggle}
            data-tag={tags.more}
            className={cn(
              'relative rounded-full bg-accent-subtle px-2 py-0.5 font-medium text-accent-subtle-content text-xs tabular-nums',
              'before:absolute before:-inset-1',
              rest.disabled ? 'cursor-default' : 'cursor-pointer',
            )}
          >
            {moreText}
          </button>
        </Tooltip.Root>
      ) : null}
      {chevron}
    </div>
  )
}
