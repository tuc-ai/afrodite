'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { Check } from '../../../icon/index.tsx'
import { useMultiSelect } from '../../hooks/context.multi-select.hook.tsx'
import type { MultiSelectOption } from '../../hooks/state.multi-select.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: cn(
        'relative flex min-h-10 cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 text-sm',
        'transition-colors duration-(--duration-fast) hover:bg-surface-hover',
        // Outline on the inside, like the active option in `Select`: outside, the scrollable list's edge would clip the ring.
      ),
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type MultiSelectOptionItemProps = Omit<LabelHTMLAttributes<HTMLLabelElement>, 'htmlFor'> &
  VariantProps<typeof variants> & {
    option: MultiSelectOption
  }

/** Uma opção: checkbox (`sr-only`, caixa desenhada pelo `peer`), rótulo, descrição e contagem. */
export const MultiSelectOptionItem: FC<MultiSelectOptionItemProps> = ({
  className,
  variant,
  option,
  ...rest
}) => {
  const { triggerId, value, toggle, numberFormat } = useMultiSelect()
  const optionId = `${triggerId}-${option.value}`
  const descriptionId = option.description ? `${optionId}-description` : undefined

  return (
    <label
      {...rest}
      htmlFor={optionId}
      data-tag={tags.option}
      className={cn(variants({ variant }), className)}
    >
      <input
        id={optionId}
        type="checkbox"
        checked={value.includes(option.value)}
        onChange={(event) => toggle(option.value, event.currentTarget.checked)}
        aria-describedby={descriptionId}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-transparent',
          'transition-colors duration-(--duration-fast)',
          'peer-checked:border-accent peer-checked:bg-accent peer-checked:text-content-onaccent',
        )}
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        {/* Wrap instead of ellipsis: in a filter the whole label matters. */}
        <span className="break-words font-medium text-content">{option.label}</span>
        {option.description ? (
          <span id={descriptionId} className="text-content-muted text-xs">
            {option.description}
          </span>
        ) : null}
      </span>
      {option.count !== undefined ? (
        <span className="mt-0.5 shrink-0 text-content-muted text-xs tabular-nums">
          {numberFormat.format(option.count)}
        </span>
      ) : null}
    </label>
  )
}
