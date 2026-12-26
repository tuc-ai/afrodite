export type DateRange = { start: Date | null; end: Date | null }

export const weekdayNames = (locale?: string): string[] => {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  // 2024-01-07 é um domingo — a semana começa no índice 0 de `Date#getDay()`.
  return Array.from({ length: 7 }, (_, index) => format.format(new Date(2024, 0, 7 + index)))
}

export function startOfDay(date: Date): Date {
  const clone = new Date(date)
  clone.setHours(0, 0, 0, 0)
  return clone
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  return (
    !!a &&
    !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

/** Dia fora de `[minDate, maxDate]` (comparação por dia, limites inclusive) não pode ser escolhido. */
export function isOutOfRange(day: Date, minDate?: Date, maxDate?: Date): boolean {
  const value = startOfDay(day)
  return (!!minDate && value < startOfDay(minDate)) || (!!maxDate && value > startOfDay(maxDate))
}

export function monthLabel(date: Date, locale?: string): string {
  const label = date.toLocaleDateString(locale, { month: 'long', year: 'numeric' })
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function buildCells(view: Date): Array<Date | null> {
  const year = view.getFullYear()
  const month = view.getMonth()
  const startWeekday = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells: Array<Date | null> = Array.from({ length: startWeekday }, () => null)
  for (let day = 1; day <= total; day++) cells.push(new Date(year, month, day))
  return cells
}

export function formatDate(date: Date | null, locale?: string): string {
  return date ? date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''
}

export function formatDateTime(date: Date | null, locale?: string): string {
  return date
    ? date.toLocaleString(locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : ''
}
