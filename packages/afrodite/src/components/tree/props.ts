import type { ReactNode } from 'react'

/** Marks (`data-tag`) of each atom - stable hook for tests and debugging. */
export const tags = {
  root: 'tree:root',
  item: 'tree:item',
  group: 'tree:group',
  context: 'tree:context',
  count: 'tree:count',
  action: 'tree:action',
} as const

export type TreeNode = {
  id: string
  label: string
  /** Secondary visible text after the label (muted), read as the item description. */
  context?: string
  /** Badge at the row end: `value` is shown, `label` is its accessible name ("12 fields"), joined to the item name. */
  count?: { value: number; label: string }
  /** Leading glyph (decorative). */
  icon?: ReactNode
  /** Native tooltip of the row (full text when truncated). */
  title?: string
  children?: readonly TreeNode[]
}
