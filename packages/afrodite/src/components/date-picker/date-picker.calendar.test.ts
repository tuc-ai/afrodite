import { describe, expect, it } from 'vitest'
import { buildCells, formatDate, isOutOfRange, isSameDay, startOfDay } from './date-picker.calendar.ts'

describe('date-picker.calendar', () => {
  it('buildCells monta fev/2024 com 29 dias e o preenchimento até o 1º dia da semana', () => {
    const cells = buildCells(new Date(2024, 1, 1))
    // 01/02/2024 é uma quinta-feira — índice 4 de `Date#getDay()`.
    const padding = cells.filter((cell) => cell === null)
    const days = cells.filter((cell): cell is Date => cell !== null)

    expect(padding).toHaveLength(4)
    expect(cells.slice(0, 4).every((cell) => cell === null)).toBe(true)
    expect(days).toHaveLength(29)
    expect(days[0]?.getDate()).toBe(1)
    expect(days.at(-1)?.getDate()).toBe(29)
  })

  it('formatDate devolve string vazia sem data', () => {
    expect(formatDate(null)).toBe('')
    expect(formatDate(new Date(2024, 1, 29), 'pt-BR')).toBe('29/02/2024')
  })

  it('isSameDay ignora o horário e recusa nulos', () => {
    expect(isSameDay(new Date(2024, 1, 29, 8), new Date(2024, 1, 29, 23, 59))).toBe(true)
    expect(isSameDay(new Date(2024, 1, 29), new Date(2024, 1, 28))).toBe(false)
    expect(isSameDay(null, new Date(2024, 1, 29))).toBe(false)
    expect(isSameDay(null, null)).toBe(false)
  })

  it('startOfDay zera o horário sem mutar a data recebida', () => {
    const input = new Date(2024, 1, 29, 15, 30, 10, 5)
    const result = startOfDay(input)

    expect(result.getHours()).toBe(0)
    expect(result.getMinutes()).toBe(0)
    expect(input.getHours()).toBe(15)
  })

  it('isOutOfRange bloqueia dias antes do minDate e depois do maxDate, inclusive nos limites', () => {
    const min = new Date(2024, 1, 10, 18)
    const max = new Date(2024, 1, 20, 8)

    expect(isOutOfRange(new Date(2024, 1, 9), min, max)).toBe(true)
    expect(isOutOfRange(new Date(2024, 1, 10), min, max)).toBe(false)
    expect(isOutOfRange(new Date(2024, 1, 20, 23), min, max)).toBe(false)
    expect(isOutOfRange(new Date(2024, 1, 21), min, max)).toBe(true)
    expect(isOutOfRange(new Date(2024, 1, 21))).toBe(false)
  })
})
