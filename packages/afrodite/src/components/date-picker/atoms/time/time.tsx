'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { type FC, type HTMLAttributes, useId } from 'react'
import { cn } from '../../../../cn.ts'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'mt-3 border-border border-t pt-3',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

const TIME_INPUT_CLASSES = cn(
  'h-11 min-w-0 rounded-md border border-border bg-surface px-3 text-center font-semibold text-base text-content tabular-nums',
  'transition-colors duration-(--duration-fast) [appearance:textfield]',
  '[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
)

export type DatePickerTimeProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Hora e minuto do `mode="datetime"`; fora dele não renderiza nada. */
export const DatePickerTime: FC<DatePickerTimeProps> = ({ className, variant, ...rest }) => {
  const { mode, single: value, labels, setTime: onChange } = useDatePicker()
  const id = useId()

  if (mode !== 'datetime') return null

  const hours = value?.getHours() ?? 0
  const minutes = value?.getMinutes() ?? 0

  const parseTimePart = (rawValue: string, max: number): number | null => {
    if (rawValue === '') return null
    const parsed = Number.parseInt(rawValue, 10)
    if (Number.isNaN(parsed)) return null
    return Math.min(Math.max(parsed, 0), max)
  }

  return (
    <div {...rest} data-tag={tags.time} className={cn(variants({ variant }), className)}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <label htmlFor={`${id}-hours`} className="flex min-w-0 flex-col gap-1.5">
          <span className="font-medium text-content-muted text-xs">{labels.hour}</span>
          <input
            id={`${id}-hours`}
            type="number"
            inputMode="numeric"
            min={0}
            max={23}
            step={1}
            value={hours}
            onChange={(event) => {
              const nextHours = parseTimePart(event.currentTarget.value, 23)
              if (nextHours !== null) onChange(nextHours, minutes)
            }}
            onFocus={(event) => event.currentTarget.select()}
            className={TIME_INPUT_CLASSES}
          />
        </label>

        <span className="pb-2.5 font-semibold text-content-muted" aria-hidden>
          :
        </span>

        <label htmlFor={`${id}-minutes`} className="flex min-w-0 flex-col gap-1.5">
          <span className="font-medium text-content-muted text-xs">{labels.minute}</span>
          <input
            id={`${id}-minutes`}
            type="number"
            inputMode="numeric"
            min={0}
            max={59}
            step={1}
            value={minutes}
            onChange={(event) => {
              const nextMinutes = parseTimePart(event.currentTarget.value, 59)
              if (nextMinutes !== null) onChange(hours, nextMinutes)
            }}
            onFocus={(event) => event.currentTarget.select()}
            className={TIME_INPUT_CLASSES}
          />
        </label>
      </div>
    </div>
  )
}
