import { describe, expect, it } from 'vitest'
import { filterComboboxOptions, normalizeSearch } from './combobox.filter.ts'

const OPTIONS = [
  { value: '1', label: 'São Paulo', description: 'SP' },
  { value: '2', label: 'Paraná', description: 'PR' },
  { value: '3', label: 'Acre' },
]

describe('filterComboboxOptions', () => {
  it('ignora acento e caixa', () => {
    expect(normalizeSearch('  São ')).toBe('sao')
    expect(filterComboboxOptions(OPTIONS, 'sao').map((option) => option.value)).toEqual(['1'])
    expect(filterComboboxOptions(OPTIONS, 'PARANA').map((option) => option.value)).toEqual(['2'])
  })

  it('casa também pela descrição; busca vazia devolve tudo', () => {
    expect(filterComboboxOptions(OPTIONS, 'pr').map((option) => option.value)).toEqual(['2'])
    expect(filterComboboxOptions(OPTIONS, '  ')).toHaveLength(3)
  })
})
