'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { CalendarDays } from '../../../icon/index.tsx'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('border-border hover:border-border-strong', {
  variants: {
    variant: {
      standard: cn(
        'flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-md border bg-surface px-4 text-left text-sm',
        'transition-colors duration-(--duration-fast)',
      ),
      custom: '',
    },
    // `inline`: sem borda, fundo nem ícone em repouso (o valor alinha com as definições
    // somente leitura); fundo no hover; desabilitado vira texto.
    appearance: {
      boxed: '',
      inline: [
        '-mx-1.5 h-8 w-[calc(100%+--spacing(3))] bg-transparent px-1.5',
        'border-transparent hover:border-transparent enabled:hover:bg-surface-sunken disabled:cursor-default',
      ],
    },
  },
  defaultVariants: { variant: 'standard', appearance: 'boxed' },
})

export type DatePickerTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants>

/** Gatilho do painel: ícone de calendário + data escolhida (ou o `placeholder`). */
export const DatePickerTrigger: FC<DatePickerTriggerProps> = ({
  className,
  variant,
  appearance,
  ...rest
}) => {
  const { id, setOpen, triggerText, placeholder } = useDatePicker()

  return (
    <button
      {...rest}
      id={id}
      type="button"
      onClick={() => setOpen((value) => !value)}
      data-tag={tags.trigger}
      className={cn(variants({ variant, appearance }), className)}
    >
      {appearance === 'inline' ? null : (
        <CalendarDays className="size-4.5 shrink-0 text-content-muted" aria-hidden />
      )}
      <span className={cn('truncate', triggerText ? 'text-content' : 'text-content-subtle')}>
        {triggerText || placeholder}
      </span>
    </button>
  )
}
