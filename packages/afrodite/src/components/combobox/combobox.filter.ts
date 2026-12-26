import type { ReactNode } from 'react'

/**
 * Filtro local do `Combobox` (opções já carregadas): sem diferenciar
 * maiúsculas nem acentos — "sao" acha "São Paulo". Puro, testado ao lado.
 */
export type ComboboxOption = {
  value: string
  label: string
  /** Linha de apoio (o caminho da categoria, a sigla do estado…). */
  description?: string
  disabled?: boolean
  /** Antes do rótulo, na opção e no campo (único): avatar, ícone. Decorativo: o nome vai no `label`. */
  leading?: ReactNode
}

export const normalizeSearch = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

export function filterComboboxOptions(options: readonly ComboboxOption[], query: string): ComboboxOption[] {
  const needle = normalizeSearch(query)
  if (!needle) return [...options]
  return options.filter((option) =>
    normalizeSearch(`${option.label} ${option.description ?? ''}`).includes(needle),
  )
}
