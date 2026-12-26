'use client'

import { type KeyboardEvent, useRef, useState } from 'react'

/** The minimum a visible row needs for keyboard navigation (pre-order, as on screen). */
export type TreeNavigationRow = {
  node: { id: string; label: string }
  hasChildren: boolean
  expanded: boolean
  /** Parent `id`; `null` at the root. */
  parent: string | null
}

export type TreeNavigationOptions<Row extends TreeNavigationRow> = {
  rows: readonly Row[]
  /** Tab stop fallbacks when the last focused row is gone, most preferred first (`null` skipped). */
  preferred?: readonly (string | null)[]
  setOpen: (id: string, open: boolean) => void
  /** Enter or Space on the treeitem itself (not on an inner button or link, which act natively). */
  onActivate: (row: Row, event: KeyboardEvent<HTMLElement>) => void
}

/** How long typed letters add up into one prefix search (APG type-ahead). */
const TYPEAHEAD_RESET_MS = 500

export const useTreeNavigation = <Row extends TreeNavigationRow>({
  rows,
  preferred = [],
  setOpen,
  onActivate,
}: TreeNavigationOptions<Row>) => {
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const items = useRef(new Map<string, HTMLElement>())
  const typeahead = useRef({ text: '', at: 0 })

  const visible = new Set(rows.map((row) => row.node.id))
  const tabStop =
    (focusedId && visible.has(focusedId) ? focusedId : null) ??
    preferred.find((id): id is string => id !== null && visible.has(id)) ??
    rows[0]?.node.id ??
    null

  const focus = (id: string) => {
    setFocusedId(id)
    items.current.get(id)?.focus()
  }

  const register = (id: string) => (element: HTMLElement | null) => {
    if (element) items.current.set(id, element)
    else items.current.delete(id)
  }

  const findByPrefix = (index: number, key: string): string | undefined => {
    const now = Date.now()
    const text = now - typeahead.current.at > TYPEAHEAD_RESET_MS ? key : typeahead.current.text + key
    typeahead.current = { text, at: now }
    const ordered = [...rows.slice(index + (text.length === 1 ? 1 : 0)), ...rows.slice(0, index + 1)]
    const prefix = text.toLocaleLowerCase()
    return ordered.find((row) => row.node.label.toLocaleLowerCase().startsWith(prefix))?.node.id
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    const target = event.target as HTMLElement
    const item = target.closest<HTMLElement>('[role="treeitem"]')
    const index = rows.findIndex((row) => row.node.id === item?.dataset.treeId)
    const row = rows[index]
    if (!row) return

    const focusAt = (position: number) => {
      const id = rows[position]?.node.id
      if (id) focus(id)
    }

    switch (event.key) {
      case 'ArrowDown':
        focusAt(index + 1)
        break
      case 'ArrowUp':
        focusAt(index - 1)
        break
      case 'Home':
        focusAt(0)
        break
      case 'End':
        focusAt(rows.length - 1)
        break
      case 'ArrowRight':
        if (row.hasChildren && !row.expanded) setOpen(row.node.id, true)
        else if (row.hasChildren) focusAt(index + 1)
        break
      case 'ArrowLeft':
        if (row.hasChildren && row.expanded) setOpen(row.node.id, false)
        else if (row.parent) focus(row.parent)
        break
      case 'Enter':
      case ' ':
        if (target !== item) return
        onActivate(row, event)
        break
      default: {
        if (event.key.length !== 1) return
        const match = findByPrefix(index, event.key)
        if (match) focus(match)
        break
      }
    }
    event.preventDefault()
  }

  return { tabStop, focus, setFocusedId, register, onKeyDown }
}
