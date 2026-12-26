'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { DatePickerProvider } from '../../hooks/context.date-picker.hook.tsx'
import { type DatePickerStateProps, useDatePickerState } from '../../hooks/state.date-picker.hook.ts'
import { tags } from '../../props.ts'

export type { DatePickerLabels } from '../../hooks/state.date-picker.hook.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'relative',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type DatePickerRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> &
  VariantProps<typeof variants> &
  DatePickerStateProps

/**
 * Date picker de calendário mensal com dia selecionado em círculo e faixa de
 * intervalo. Suporta `mode`: `single` (um dia), `datetime` (dia + hora) e
 * `range` (início/fim).
 */
export const DatePickerRoot: FC<DatePickerRootProps> = (props) => {
  const {
    children,
    className,
    variant,
    mode: _mode,
    value: _value,
    onChange: _onChange,
    label: _label,
    placeholder: _placeholder,
    minDate: _minDate,
    maxDate: _maxDate,
    id: _id,
    months: _months,
    locale: _locale,
    labels: _labels,
    ...rest
  } = props
  const state = useDatePickerState(props)

  return (
    <DatePickerProvider value={state}>
      <div
        {...rest}
        ref={state.anchorRef}
        data-tag={tags.root}
        className={cn(variants({ variant }), className)}
      >
        {children}
      </div>
    </DatePickerProvider>
  )
}
