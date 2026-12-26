'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'
import { DatePickerMonth } from '../month/month.tsx'

const variants = cva('', {
  variants: {
    variant: {
      // No celular cabe um mês por vez.
      standard: 'flex gap-6 max-sm:[&>*+*]:hidden',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerMonthsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** As grades dos meses em vista (`months` do `Root`: 1, ou 2 no `range`), ligadas à seleção. */
export const DatePickerMonths: FC<DatePickerMonthsProps> = ({ className, variant, ...rest }) => {
  const { view, months, single, range, minDate, maxDate, locale, pick } = useDatePicker()

  return (
    <div {...rest} data-tag={tags.months} className={cn(variants({ variant }), className)}>
      {Array.from({ length: months }).map((_, offset) => {
        const monthDate = new Date(view.getFullYear(), view.getMonth() + offset, 1)
        return (
          <DatePickerMonth
            key={monthDate.toISOString()}
            view={monthDate}
            selected={single}
            start={range.start}
            end={range.end}
            minDate={minDate}
            maxDate={maxDate}
            locale={locale}
            onPick={pick}
          />
        )
      })}
    </div>
  )
}
