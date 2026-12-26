'use client'

import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useCallback,
  useId,
  useRef,
  useState,
} from 'react'
import { type DateRange, formatDate, formatDateTime, startOfDay } from '../date-picker.calendar.ts'

export type DatePickerLabels = {
  previousMonth: string
  nextMonth: string
  clear: string
  apply: string
}

type BaseProps = {
  /** Id do gatilho (o `htmlFor` do rótulo). Sem ele, um `useId()`. */
  id?: string
  label?: string
  /** Texto do gatilho quando não há data escolhida. Sem ele o gatilho fica vazio. */
  placeholder?: string
  minDate?: Date
  /** Último dia que pode ser escolhido (os seguintes ficam desabilitados). */
  maxDate?: Date
  months?: 1 | 2
  /** Locale do calendário (nomes de dia/mês e formato da data). Default: o do ambiente. */
  locale?: string
  labels: DatePickerLabels
}

type SingleProps = BaseProps & {
  mode?: 'single'
  value: Date | null
  onChange: (value: Date | null) => void
}
/** `datetime` mostra hora e minuto — e por isso exige os dois rótulos a mais. */
type DateTimeProps = BaseProps & {
  mode: 'datetime'
  labels: DatePickerLabels & { hour: string; minute: string }
  value: Date | null
  onChange: (value: Date | null) => void
}
type RangeProps = BaseProps & {
  mode: 'range'
  value: DateRange
  onChange: (value: DateRange) => void
}

export type DatePickerStateProps = SingleProps | DateTimeProps | RangeProps

export type DatePickerStateValue = {
  id: string
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  close: () => void
  view: Date
  setView: Dispatch<SetStateAction<Date>>
  mode: 'single' | 'datetime' | 'range'
  isRange: boolean
  months: number
  single: Date | null
  range: DateRange
  triggerText: string
  pick: (day: Date) => void
  setTime: (hours: number, minutes: number) => void
  clear: () => void
  /** O `div` do `Root` — o painel se ancora nele. */
  anchorRef: RefObject<HTMLDivElement | null>
  minDate?: Date
  maxDate?: Date
  locale?: string
  /** Em `datetime` traz também `hour`/`minute`. */
  labels: DatePickerLabels & { hour?: string; minute?: string }
  placeholder?: string
  label?: string
}

/**
 * Estado do date picker de calendário mensal: aberto/fechado, mês em vista,
 * escolha de dia (`single`, `datetime` com hora, `range` início/fim) e limpar.
 */
export const useDatePickerState = (props: DatePickerStateProps): DatePickerStateValue => {
  const { label, placeholder, minDate, maxDate, locale, labels } = props
  const mode = props.mode ?? 'single'
  const isRange = mode === 'range'
  const months = props.months ?? (isRange ? 2 : 1)

  const [open, setOpen] = useState(false)
  const [view, setView] = useState<Date>(() => {
    const base = (isRange ? (props.value as DateRange).start : (props.value as Date | null)) ?? new Date()
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const anchorRef = useRef<HTMLDivElement>(null)
  const autoId = useId()
  const id = props.id ?? autoId

  const close = useCallback(() => setOpen(false), [])

  const single = !isRange ? (props.value as Date | null) : null
  const range = isRange ? (props.value as DateRange) : { start: null, end: null }

  const triggerText = isRange
    ? range.start || range.end
      ? `${formatDate(range.start, locale) || '…'} — ${formatDate(range.end, locale) || '…'}`
      : ''
    : mode === 'datetime'
      ? formatDateTime(single, locale)
      : formatDate(single, locale)

  const pick = (day: Date) => {
    if (isRange) {
      const onChange = props.onChange as (value: DateRange) => void
      if (!range.start || (range.start && range.end)) {
        onChange({ start: day, end: null })
      } else if (startOfDay(day) < startOfDay(range.start)) {
        onChange({ start: day, end: null })
      } else {
        onChange({ start: range.start, end: day })
      }
      return
    }
    const onChange = props.onChange as (value: Date | null) => void
    const next = new Date(day)
    if (mode === 'datetime' && single) {
      next.setHours(single.getHours(), single.getMinutes(), 0, 0)
    }
    onChange(next)
  }

  const setTime = (hours: number, minutes: number) => {
    const onChange = props.onChange as (value: Date | null) => void
    const base = single ?? startOfDay(new Date())
    const next = new Date(base)
    next.setHours(hours, minutes, 0, 0)
    onChange(next)
  }

  const clear = () => {
    if (isRange) (props.onChange as (v: DateRange) => void)({ start: null, end: null })
    else (props.onChange as (v: Date | null) => void)(null)
  }

  return {
    id,
    open,
    setOpen,
    close,
    view,
    setView,
    mode,
    isRange,
    months,
    single,
    range,
    triggerText,
    pick,
    setTime,
    clear,
    anchorRef,
    minDate,
    maxDate,
    locale,
    labels,
    placeholder,
    label,
  }
}
