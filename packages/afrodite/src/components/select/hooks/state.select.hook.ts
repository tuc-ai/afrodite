'use client'

import {
  type ChangeEvent,
  type CSSProperties,
  type Dispatch,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  type SetStateAction,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { useAnchoredPosition } from '../../popover/index.tsx'
import type { SelectOption, SelectRootProps } from '../atoms/root/root.tsx'
import { assignRef, watchValue } from '../select.native.ts'

/** Typeahead window — the same rhythm as the native `<select>`. */
const TYPEAHEAD_RESET_MS = 500

export type SelectStateValue = {
  // dados
  options: readonly SelectOption[]
  placeholder?: string
  invalid: boolean
  density: SelectRootProps['density']
  appearance: SelectRootProps['appearance']
  disabled?: boolean
  required?: boolean
  // ids
  triggerId: string
  listboxId: string
  optionId: (index: number) => string
  // refs
  triggerRef: RefObject<HTMLButtonElement | null>
  selectRef: RefObject<HTMLSelectElement | null>
  optionRefs: RefObject<Array<HTMLDivElement | null>>
  layerRef: RefObject<HTMLDivElement | null>
  bindSelect: (element: HTMLSelectElement | null) => void
  // estado
  open: boolean
  active: number
  keyboard: boolean
  width: number | undefined
  current: string
  selectedIndex: number
  selected: SelectOption | undefined
  style: CSSProperties
  maxHeight: number | undefined
  // ações
  openList: (index?: number) => void
  choose: (index: number) => void
  setActive: Dispatch<SetStateAction<number>>
  setKeyboard: Dispatch<SetStateAction<boolean>>
  setOpen: Dispatch<SetStateAction<boolean>>
  onTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void
  onTriggerClick: (event: MouseEvent<HTMLButtonElement>) => void
  onTriggerKeyUp: (event: KeyboardEvent<HTMLButtonElement>) => void
  onTriggerBlur: () => void
  onNativeChange: (event: ChangeEvent<HTMLSelectElement>) => void
  // aria vindos das props
  ariaDescribedBy?: string
  ariaLabel?: string
  ariaLabelledBy?: string
}

export const useSelectState = ({
  options,
  placeholder,
  invalid = false,
  density,
  appearance,
  id,
  disabled,
  value,
  defaultValue,
  onChange,
  ref,
  required,
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: SelectRootProps): SelectStateValue => {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const listboxId = `${triggerId}-listbox`
  const optionId = (index: number) => `${listboxId}-${index}`

  const triggerRef = useRef<HTMLButtonElement>(null)
  const selectRef = useRef<HTMLSelectElement | null>(null)
  const optionRefs = useRef<Array<HTMLDivElement | null>>([])
  const typeahead = useRef({ query: '', timer: 0 })

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  // From the keyboard the active option gets the focus outline; a hover background alone almost disappears on the panel in the dark theme.
  const [keyboard, setKeyboard] = useState(false)
  const [width, setWidth] = useState<number>()
  const [uncontrolled, setUncontrolled] = useState(() =>
    defaultValue === undefined ? '' : String(defaultValue),
  )

  const controlled = value !== undefined
  const current = controlled ? String(value) : uncontrolled
  const selectedIndex = options.findIndex((option) => option.value === current)
  const selected = options[selectedIndex]

  const {
    ref: layerRef,
    style,
    maxHeight,
  } = useAnchoredPosition({
    open,
    anchorRef: triggerRef,
    side: 'bottom',
    align: 'start',
  })

  // The ref is recreated when the caller sends a new one (`register` sends one per render) — the same as a raw `<select>`.
  const bindSelect = useCallback(
    (element: HTMLSelectElement | null) => {
      selectRef.current = element
      if (element) watchValue(element, setUncontrolled)
      assignRef(ref, element)
    },
    [ref],
  )

  // Without `value`/`register`, the native itself picks the initial option (first enabled, or `defaultValue`) — read after mount.
  useLayoutEffect(() => {
    const select = selectRef.current
    if (select) setUncontrolled(select.value)

    // `form.reset()` returns the native to the default with no `change` event; the `reset` event fires BEFORE the change, hence the `setTimeout`.
    const form = select?.form
    if (!form) return
    const onReset = () => window.setTimeout(() => setUncontrolled(select.value))
    form.addEventListener('reset', onReset)
    return () => form.removeEventListener('reset', onReset)
  }, [])

  // The panel starts at the trigger's width and grows if a label needs it.
  useLayoutEffect(() => {
    if (open) setWidth(triggerRef.current?.offsetWidth)
  }, [open])

  useEffect(() => {
    if (open) optionRefs.current[active]?.scrollIntoView?.({ block: 'nearest' })
  }, [open, active])

  useEffect(() => {
    if (!open) return

    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    }

    window.addEventListener('keydown', onEscape, true)
    return () => window.removeEventListener('keydown', onEscape, true)
  }, [open])

  // Blur already closes; this covers Safari, where clicking a button does not focus it.
  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target) || layerRef.current?.contains(target)) return
      setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, layerRef])

  /** Nearest enabled option to `target` (clamped), searching `dir` first, then back; -1 when none is enabled. */
  const nearest = (target: number, dir: 1 | -1) => {
    const start = Math.min(Math.max(target, 0), options.length - 1)
    for (const step of [dir, -dir]) {
      for (let index = start; index >= 0 && index < options.length; index += step) {
        if (!options[index]?.disabled) return index
      }
    }
    return -1
  }

  const move = (offset: number) =>
    setActive((index) => {
      const next = nearest(index + offset, offset > 0 ? 1 : -1)
      return next === -1 ? index : next
    })

  const openList = (index = selectedIndex) => {
    if (disabled || options.length === 0) return
    setActive(Math.max(nearest(index, 1), 0))
    setOpen(true)
  }

  const choose = (index: number) => {
    setOpen(false)
    const option = options[index]
    const select = selectRef.current
    if (!option || option.disabled || !select || option.value === current) return

    // Same sequence as the native. `change` comes from the real `<select>`, so the
    // caller gets a genuine `ChangeEvent<HTMLSelectElement>` — and, if it is
    // controlled and refuses the change, React restores the value itself.
    select.value = option.value
    select.dispatchEvent(new Event('input', { bubbles: true }))
    select.dispatchEvent(new Event('change', { bubbles: true }))
  }

  /** Prefix search; repeating the same letter cycles the options that start with it. */
  const typeTo = (key: string) => {
    const state = typeahead.current
    window.clearTimeout(state.timer)
    state.query += key.toLowerCase()
    state.timer = window.setTimeout(() => {
      state.query = ''
    }, TYPEAHEAD_RESET_MS)

    const repeated = [...state.query].every((char) => char === state.query[0])
    const query = repeated ? state.query.slice(0, 1) : state.query
    const base = open ? active : selectedIndex
    const from = repeated ? base + 1 : Math.max(base, 0)

    for (let step = 0; step < options.length; step++) {
      const index = (from + step) % options.length
      if (!options[index]?.disabled && options[index]?.label.toLowerCase().startsWith(query)) {
        if (open) setActive(index)
        else openList(index)
        return
      }
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1
    setKeyboard(true)

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        if (!open) return openList()
        if (event.altKey) return choose(active)
        move(event.key === 'ArrowDown' ? 1 : -1)
        return
      }
      case 'Home':
      case 'End': {
        event.preventDefault()
        const index = event.key === 'Home' ? nearest(0, 1) : nearest(last, -1)
        if (index === -1) return
        if (open) setActive(index)
        else openList(index)
        return
      }
      case 'PageUp':
      case 'PageDown': {
        if (!open) return
        event.preventDefault()
        move(event.key === 'PageDown' ? 10 : -10)
        return
      }
      case 'Enter':
      case ' ': {
        if (event.key === ' ' && typeahead.current.query) return typeTo(' ')
        // `preventDefault` here avoids Enter's synthetic click (and the form submit).
        event.preventDefault()
        if (open) choose(active)
        else openList()
        return
      }
      case 'Escape': {
        // Open, the `window` listener above already handled it (and stopped it); closed, it belongs to the container.
        if (!open) return
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        return
      }
      case 'Tab': {
        setOpen(false)
        return
      }
      default: {
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) typeTo(event.key)
      }
    }
  }

  const onTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Safari does not focus a button on click; without focus the keyboard never arrives here.
    event.currentTarget.focus()
    setKeyboard(false)
    if (open) setOpen(false)
    else openList()
  }

  // Firefox fires Space's click on `keyup` even when `keydown` was prevented.
  const onTriggerKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === ' ') event.preventDefault()
  }

  const onTriggerBlur = () => {
    setOpen(false)
    selectRef.current?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
  }

  const onNativeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event)
    if (!controlled) setUncontrolled(event.currentTarget.value)
  }

  return {
    options,
    placeholder,
    invalid: Boolean(invalid),
    density,
    appearance,
    disabled,
    required,
    triggerId,
    listboxId,
    optionId,
    triggerRef,
    selectRef,
    optionRefs,
    layerRef,
    bindSelect,
    open,
    active,
    keyboard,
    width,
    current,
    selectedIndex,
    selected,
    style,
    maxHeight,
    openList,
    choose,
    setActive,
    setKeyboard,
    setOpen,
    onTriggerKeyDown: onKeyDown,
    onTriggerClick,
    onTriggerKeyUp,
    onTriggerBlur,
    onNativeChange,
    ariaDescribedBy,
    ariaLabel,
    ariaLabelledBy,
  }
}
