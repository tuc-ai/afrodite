'use client'

import {
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { FieldAppearance } from '../../text-field/index.tsx'
import { type ComboboxOption, filterComboboxOptions } from '../combobox.filter.ts'

export type { ComboboxOption } from '../combobox.filter.ts'

export type ComboboxLabels = {
  /** Lista vazia para a busca. */
  empty: string
  /** Busca assíncrona em voo. */
  loading: string
  /** A busca assíncrona falhou (`searchError`). */
  error: string
  /** Nome acessível do botão de limpar. */
  clear: string
  /** Nome acessível do "x" de um selecionado (múltiplo). */
  remove: (label: string) => string
  /** Nome acessível e placeholder da busca do painel (`trigger="select"`); sem ele, o `placeholder`. */
  search?: string
  /** Async search below `minQueryLength`: no search ran yet, so `empty` would be a lie. */
  minQuery?: string
}

/**
 * `input`: o próprio campo é a busca (chips dentro dele). `select`: gatilho fechado com a
 * cara do `Select`; a busca vai para o topo do painel.
 */
export type ComboboxTriggerMode = 'input' | 'select'

export type ComboboxStateProps = {
  id?: string
  label: string
  /** Opções conhecidas — filtradas localmente pela busca. Sem `onSearch`, são as únicas. */
  options?: readonly ComboboxOption[]
  /** Busca assíncrona: chamada (com atraso) a cada digitação; rejeitar = `searchError`. */
  onSearch?: (query: string) => Promise<readonly ComboboxOption[]>
  /** Rótulos dos valores já escolhidos que podem não estar nas opções (busca assíncrona, link antigo). */
  selected?: readonly ComboboxOption[]
  /** Os valores escolhidos — no modo único, no máximo um. */
  value: readonly string[]
  /** Os valores novos e, na mesma ordem, as opções escolhidas (com rótulo). */
  onChange: (value: string[], options: ComboboxOption[]) => void
  multiple?: boolean
  labels: ComboboxLabels
  placeholder?: string
  /** Busca assíncrona só a partir de N caracteres (padrão 0: abre já buscando). */
  minQueryLength?: number
  debounceMs?: number
  disabled?: boolean
  required?: boolean
  /** Mostra o "x" de limpar quando há valor (padrão `true`). `false` quando "nenhum" é uma opção da lista. */
  clearable?: boolean
  error?: string
  hint?: ReactNode
  /** Decorative leading icon (e.g. a magnifier). Replaces the chevron: the field reads as a search. */
  icon?: ReactNode
  /** Moldura do campo; `inline` tira borda e fundo em repouso. */
  appearance?: FieldAppearance
  /** Quem abre a lista (padrão `input`). */
  trigger?: ComboboxTriggerMode
}

export type ComboboxStateValue = {
  inputId: string
  listId: string
  labelId: string
  errorId: string
  hintId: string
  optionId: (index: number) => string
  anchorRef: RefObject<HTMLDivElement | null>
  /** O campo de busca: o `Combobox.Input` ou, em `trigger="select"`, a busca do painel. */
  inputRef: RefObject<HTMLInputElement | null>
  /** O botão do `Combobox.Trigger` (`trigger="select"`), que recebe o foco de volta ao fechar. */
  triggerRef: RefObject<HTMLButtonElement | null>
  trigger: ComboboxTriggerMode
  /** A opção ativa para o `aria-activedescendant` da busca (só aberta). */
  activeOptionId: string | undefined
  /** Ajuda + erro, para o `aria-describedby` do campo. */
  describedBy: string | undefined
  open: boolean
  /** Largura do campo quando a lista abriu — a lista acompanha. */
  panelWidth: number | undefined
  openList: () => void
  close: () => void
  inputValue: string
  onInputChange: (event: ChangeEvent<HTMLInputElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
  visible: readonly ComboboxOption[]
  activeIndex: number
  setActiveIndex: (index: number) => void
  loading: boolean
  searchError: boolean
  /** Async search with a query still under `minQueryLength`: nothing was searched. */
  belowMinQuery: boolean
  selectedOptions: readonly ComboboxOption[]
  isSelected: (value: string) => boolean
  select: (option: ComboboxOption) => void
  remove: (value: string) => void
  clear: () => void
  clearable: boolean
  multiple: boolean
  labels: ComboboxLabels
  label: string
  placeholder?: string
  disabled: boolean
  required: boolean
  error?: string
  hint?: ReactNode
  icon?: ReactNode
  query: string
  appearance: FieldAppearance
}

/**
 * Estado do combobox (padrão WAI-ARIA "combobox com listbox"): aberto, busca,
 * opção ativa (`aria-activedescendant` — o foco fica no campo), busca
 * assíncrona com atraso e descarte de resposta velha, e a seleção (única ou
 * múltipla). Os rótulos dos escolhidos vêm de `selected` + tudo que já
 * apareceu nas opções, para um valor nunca virar um id cru na tela. Em
 * `trigger="select"` o mesmo estado serve ao gatilho e à busca do painel.
 */
export const useComboboxState = ({
  id,
  label,
  options = [],
  onSearch,
  selected = [],
  value,
  onChange,
  multiple = false,
  labels,
  placeholder,
  minQueryLength = 0,
  debounceMs = 250,
  disabled = false,
  required = false,
  clearable = true,
  error,
  hint,
  icon,
  appearance = 'boxed',
  trigger = 'input',
}: ComboboxStateProps): ComboboxStateValue => {
  const generated = useId()
  const inputId = id ?? `${generated}-input`
  const listId = `${generated}-list`
  const labelId = `${generated}-label`
  const errorId = `${generated}-error`
  const hintId = `${generated}-hint`
  const optionId = (index: number) => `${listId}-option-${index}`
  const anchorRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelSearch = trigger === 'select'
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const [remote, setRemote] = useState<readonly ComboboxOption[] | null>(null)
  /** The query `remote` answers; `null` = none, so an open async list is waiting. */
  const [answered, setAnswered] = useState<string | null>(null)
  const [searchError, setSearchError] = useState(false)
  const [known, setKnown] = useState<ReadonlyMap<string, ComboboxOption>>(() => new Map())
  const request = useRef(0)
  const [panelWidth, setPanelWidth] = useState<number>()

  useLayoutEffect(() => {
    if (open) setPanelWidth(anchorRef.current?.offsetWidth)
  }, [open])

  // `select`: o painel abriu para buscar, então o foco vai para a busca. De novo no próximo
  // quadro: o painel nasce invisível até ser medido (`useAnchoredPosition`), e elemento
  // invisível não recebe foco (o mesmo do `label-switcher`).
  useEffect(() => {
    if (!open || !panelSearch) return
    const focusSearch = () => {
      if (document.activeElement !== inputRef.current) inputRef.current?.focus()
    }
    focusSearch()
    const frame = window.requestAnimationFrame?.(focusSearch)
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [open, panelSearch])

  // The list scrolls: keep the keyboard-active option in view.
  useEffect(() => {
    if (open && activeIndex >= 0)
      document.getElementById(`${listId}-option-${activeIndex}`)?.scrollIntoView?.({ block: 'nearest' })
  }, [open, activeIndex, listId])

  /** The `onSearch` that `remote` came from: another one is another source, its old answer never shows. */
  const searchedWith = useRef(onSearch)
  // Busca assíncrona: atraso, e só a resposta do último pedido vale.
  useEffect(() => {
    if (searchedWith.current !== onSearch) {
      searchedWith.current = onSearch
      setRemote(null)
    }
    if (!onSearch || !open) return
    if (query.trim().length < minQueryLength) {
      setRemote(null)
      return
    }
    const current = ++request.current
    setSearchError(false)
    const timer = setTimeout(() => {
      onSearch(query.trim()).then(
        (found) => {
          if (current !== request.current) return
          setRemote(found)
          setAnswered(query)
          setKnown((previous) => {
            const next = new Map(previous)
            for (const option of found) next.set(option.value, option)
            return next
          })
        },
        () => {
          if (current !== request.current) return
          setRemote([])
          setAnswered(query)
          setSearchError(true)
        },
      )
    }, debounceMs)
    return () => {
      clearTimeout(timer)
      request.current++
      setAnswered(null)
    }
  }, [onSearch, open, query, minQueryLength, debounceMs])

  const belowMinQuery = !!onSearch && query.trim().length < minQueryLength
  // Derived, not set by the effect: true in the same render as the keystroke.
  const loading = !!onSearch && open && !belowMinQuery && answered !== query
  const visible = useMemo(
    () => (onSearch ? (remote ?? []) : filterComboboxOptions(options, query)),
    [onSearch, remote, options, query],
  )

  const byValue = useMemo(() => {
    const map = new Map(known)
    for (const option of options) map.set(option.value, option)
    for (const option of selected) map.set(option.value, option)
    return map
  }, [known, options, selected])

  const selectedOptions = value.map((item) => byValue.get(item) ?? { value: item, label: item })
  const isSelected = (item: string) => value.includes(item)

  const openList = () => {
    if (disabled) return
    setOpen(true)
  }
  // `select`: fechar (Escape, clique fora, escolha única) devolve o foco ao gatilho - a busca some com o painel.
  const close = () => {
    setOpen(false)
    setQuery('')
    setActiveIndex(-1)
    if (panelSearch) triggerRef.current?.focus()
  }

  const emit = (next: string[], extra?: ComboboxOption) =>
    onChange(
      next,
      next.map((item) =>
        extra?.value === item ? extra : (byValue.get(item) ?? { value: item, label: item }),
      ),
    )

  const select = (option: ComboboxOption) => {
    if (option.disabled) return
    setKnown((previous) => new Map(previous).set(option.value, option))
    if (multiple) {
      emit(
        isSelected(option.value) ? value.filter((item) => item !== option.value) : [...value, option.value],
        option,
      )
      // `select`: a busca fica (marcar várias do mesmo filtro); no `input` ela divide o campo com os chips.
      if (!panelSearch) setQuery('')
      inputRef.current?.focus()
      return
    }
    emit([option.value], option)
    close()
  }

  const remove = (item: string) => emit(value.filter((current) => current !== item))
  // Com o painel fechado a busca do `select` não existe: o foco fica no gatilho.
  const clear = () => {
    emit([])
    setQuery('')
    const focusTarget = inputRef.current ?? triggerRef.current
    focusTarget?.focus()
  }

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.currentTarget.value)
    setActiveIndex(0)
    if (!open) setOpen(true)
  }

  const move = (delta: number) => {
    if (!visible.length) return setActiveIndex(-1)
    setActiveIndex((current) => {
      const start = current < 0 ? (delta > 0 ? -1 : visible.length) : current
      return (start + delta + visible.length) % visible.length
    })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // The options on screen answer the previous query: the keyboard waits for this one's.
    if (loading && ['Enter', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault()
      return
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (!open) openList()
        move(1)
        return
      case 'ArrowUp':
        event.preventDefault()
        if (!open) openList()
        move(-1)
        return
      case 'Home':
        if (open && visible.length) {
          event.preventDefault()
          setActiveIndex(0)
        }
        return
      case 'End':
        if (open && visible.length) {
          event.preventDefault()
          setActiveIndex(visible.length - 1)
        }
        return
      case 'Enter': {
        const option = open ? visible[activeIndex] : undefined
        if (option) {
          // Enter numa opção escolhe — não envia o formulário em volta.
          event.preventDefault()
          select(option)
        }
        return
      }
      case 'Escape':
        if (open) {
          event.preventDefault()
          close()
        }
        return
      case 'Tab':
        if (open) close()
        return
      case 'Backspace':
        // Só com chips: sem eles (`select`) apagar a busca vazia não pode tirar um escolhido escondido.
        if (multiple && !panelSearch && !query && value.length) remove(value[value.length - 1] as string)
        return
      default:
        return
    }
  }

  const single = !multiple ? selectedOptions[0] : undefined
  const inputValue = open || multiple ? query : (single?.label ?? '')
  const activeOptionId =
    open && !loading && activeIndex >= 0 && activeIndex < visible.length ? optionId(activeIndex) : undefined
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return {
    inputId,
    listId,
    labelId,
    errorId,
    hintId,
    optionId,
    anchorRef,
    inputRef,
    triggerRef,
    trigger,
    activeOptionId,
    describedBy,
    open,
    panelWidth,
    openList,
    close,
    inputValue,
    onInputChange,
    onKeyDown,
    visible,
    activeIndex: loading ? -1 : activeIndex,
    setActiveIndex,
    loading,
    searchError,
    belowMinQuery,
    selectedOptions,
    isSelected,
    select,
    remove,
    clear,
    clearable,
    multiple,
    labels,
    label,
    placeholder,
    disabled,
    required,
    error,
    hint,
    icon,
    query,
    appearance,
  }
}
