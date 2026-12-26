'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { buildCells, isOutOfRange, isSameDay, startOfDay, weekdayNames } from '../../date-picker.calendar.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'w-66.5',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerMonthProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof variants> & {
    view: Date
    selected: Date | null
    start: Date | null
    end: Date | null
    minDate?: Date
    maxDate?: Date
    locale?: string
    onPick: (day: Date) => void
  }

/**
 * Grade de um mês (dias da semana + dias). Props explícitas, sem contexto: dá para
 * usar fora do `DatePicker.Root`.
 */
export const DatePickerMonth: FC<DatePickerMonthProps> = ({
  className,
  variant,
  view,
  selected,
  start,
  end,
  minDate,
  maxDate,
  locale,
  onPick,
  ...rest
}) => {
  const cells = buildCells(view)
  const weekdays = weekdayNames(locale)
  const today = startOfDay(new Date())

  return (
    <div {...rest} data-tag={tags.month} className={cn(variants({ variant }), className)}>
      <div className="mb-2 grid grid-cols-7">
        {weekdays.map((weekday) => (
          <span key={weekday} className="py-1 text-center font-medium text-[10px] text-content-subtle">
            {weekday}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((day, index) => {
          if (!day) {
            // biome-ignore lint/suspicious/noArrayIndexKey: células de preenchimento, sem identidade própria
            return <span key={`pad-${index}`} className="h-9" />
          }
          const disabled = isOutOfRange(day, minDate, maxDate)
          const isSelected = isSameDay(day, selected) || isSameDay(day, start) || isSameDay(day, end)
          const inStrip =
            !!start && !!end && startOfDay(day) >= startOfDay(start) && startOfDay(day) <= startOfDay(end)
          const isToday = isSameDay(day, today)
          return (
            <div
              key={day.toISOString()}
              className={cn(
                'flex h-9 items-center justify-center',
                inStrip && 'bg-accent-subtle/50',
                inStrip && isSameDay(day, start) && 'rounded-l-full',
                inStrip && isSameDay(day, end) && 'rounded-r-full',
              )}
            >
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPick(day)}
                aria-pressed={isSelected}
                className={cn(
                  'flex size-9 items-center justify-center rounded-full text-sm',
                  'transition-colors duration-(--duration-fast)',
                  isSelected
                    ? 'bg-accent font-semibold text-content-onaccent'
                    : disabled
                      ? 'cursor-not-allowed text-content-subtle/50'
                      : 'cursor-pointer text-content hover:bg-surface-hover',
                  !isSelected && isToday && 'font-bold text-accent',
                )}
              >
                {day.getDate()}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
