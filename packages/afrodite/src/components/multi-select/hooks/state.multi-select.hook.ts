'use client'

import {
  type Dispatch,
  type KeyboardEvent,
  type RefObject,
  type SetStateAction,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

export type MultiSelectOption = {
  value: string
  label: string
  description?: string
  /** Count shown on the right, formatted in the component's `locale`. */
  count?: number
}

export type MultiSelectLabels = {
  /** Trigger text when N ≥ 2 are selected. */
  selected: (count: number) => string
  clear: string
  search: string
  empty: string
  /** `Trigger chips`: visible text of the overflow chip for N hidden labels. Falls back to `+N`. */
  more?: (count: number) => string
  /** `Trigger chips`: accessible name of the overflow chip. Falls back to its visible text. */
  moreLabel?: (count: number) => string
}

export type MultiSelectStateProps = {
  id?: string
  label: string
  placeholder: string
  options: readonly MultiSelectOption[]
  value: readonly string[]
  onChange: (value: string[]) => void
  locale: string
  labels: MultiSelectLabels
  /**
   * Search field inside the panel. By default it appears from 8 options —
   * below that the whole list fits and search only costs a click.
   */
  searchable?: boolean
}

export type MultiSelectStateValue = {
  triggerId: string
  /** O `div` do `Root` — o painel se ancora e mede a largura por ele. */
  anchorRef: RefObject<HTMLDivElement | null>
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  close: () => void
  query: string
  setQuery: Dispatch<SetStateAction<string>>
  panelWidth: number | undefined
  allOptions: MultiSelectOption[]
  visible: MultiSelectOption[]
  triggerText: string
  /** Labels of the selected values, in option order (orphans last). */
  selectedLabels: string[]
  locale: string
  value: readonly string[]
  toggle: (item: string, checked: boolean) => void
  clear: () => void
  numberFormat: Intl.NumberFormat
  labels: MultiSelectLabels
  label: string
  placeholder: string
  searchable: boolean
  onRootKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void
}

/** How many options before the search field is worth it. */
const SEARCHABLE_FROM = 8

/**
 * Estado da seleção múltipla: aberto/fechado, busca, largura do painel, órfãos
 * e resumo do gatilho.
 *
 * A selected value that is not among the options (an old link, an option that
 * left the aggregate) **stays visible and clearable**: it becomes an option
 * labeled with its own value, instead of vanishing and staying stuck in the URL.
 */
export const useMultiSelectState = ({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  locale,
  labels,
  searchable = options.length >= SEARCHABLE_FROM,
}: MultiSelectStateProps): MultiSelectStateValue => {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const anchorRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [panelWidth, setPanelWidth] = useState<number>()

  // The panel matches the trigger width: a narrower dropdown reads as another control; a wider one covers the column neighbor.
  useLayoutEffect(() => {
    if (open) setPanelWidth(anchorRef.current?.offsetWidth)
  }, [open])

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  const known = new Set(options.map((option) => option.value))
  const orphans: MultiSelectOption[] = value
    .filter((item) => !known.has(item))
    .map((item) => ({ value: item, label: item }))
  const allOptions = [...options, ...orphans]

  const normalizedQuery = query.trim().toLowerCase()
  const visible = normalizedQuery
    ? allOptions.filter((option) =>
        [option.value, option.label, option.description ?? '']
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : allOptions

  const selectedLabels = allOptions
    .filter((option) => value.includes(option.value))
    .map((option) => option.label)
  const triggerText =
    selectedLabels.length === 0
      ? placeholder
      : selectedLabels.length === 1
        ? (selectedLabels[0] ?? placeholder)
        : labels.selected(selectedLabels.length)

  const toggle = (item: string, checked: boolean) =>
    onChange(checked ? [...value, item] : value.filter((current) => current !== item))

  const clear = () => onChange([])

  const numberFormat = new Intl.NumberFormat(locale)

  // Ligado ao `onKeyDown` do `Root` — o porquê está comentado lá.
  const onRootKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return
    event.preventDefault()
    close()
  }

  return {
    triggerId,
    anchorRef,
    open,
    setOpen,
    close,
    query,
    setQuery,
    panelWidth,
    allOptions,
    visible,
    triggerText,
    selectedLabels,
    locale,
    value,
    toggle,
    clear,
    numberFormat,
    labels,
    label,
    placeholder,
    searchable,
    onRootKeyDown,
  }
}
