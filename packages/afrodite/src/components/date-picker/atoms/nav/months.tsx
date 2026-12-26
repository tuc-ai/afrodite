'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { monthLabel } from '../../date-picker.calendar.ts'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-1 justify-around gap-8 px-2 max-sm:[&>*+*]:hidden',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerNavMonthsProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Rótulos ("Março de 2024") dos meses em vista — um por mês exibido. */
export const DatePickerNavMonths: FC<DatePickerNavMonthsProps> = ({ className, variant, ...rest }) => {
  const { view, months, locale } = useDatePicker()

  return (
    <div {...rest} data-tag={tags.nav.months} className={cn(variants({ variant }), className)}>
      {Array.from({ length: months }).map((_, offset) => {
        const monthDate = new Date(view.getFullYear(), view.getMonth() + offset, 1)
        return (
          <span key={monthDate.toISOString()} className="font-semibold text-base text-content">
            {monthLabel(monthDate, locale)}
          </span>
        )
      })}
    </div>
  )
}
