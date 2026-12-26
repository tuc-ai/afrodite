import type { FC, ReactNode } from 'react'
import { StateNotice } from '../../../state-notice/index.tsx'

/**
 * The two states of a listing without rows: the caller **picks** the tone, because nothing registered and a
 * filter without result never share the text. Read failures and missing permission are `BlockError`, not a
 * table state.
 */
export type TableStateTone = 'empty' | 'no-results'

/**
 * The `StateNotice` of a listing, with no box of its own: the box comes from the table (`Table.Wrapper`),
 * `TableListing` or `ListingCards`. With the header in view it sits **outside** the `<table>`, right after
 * it, inside `Table.Scroll`: a `colSpan` cell would count the columns hidden by breakpoint
 * (`hidden md:table-cell`) and create ghost columns that shrink the header.
 */
export const TableFeedbackState: FC<{
  tone: TableStateTone
  title: string
  description?: string
  action?: ReactNode
}> = ({ tone, title, description, action }) => (
  <StateNotice.Root tone="empty" data-state={tone}>
    <StateNotice.Illustration tone="empty" />
    <StateNotice.Content>
      <StateNotice.Title>{title}</StateNotice.Title>
      {description ? <StateNotice.Text>{description}</StateNotice.Text> : null}
      {action ? <StateNotice.Actions>{action}</StateNotice.Actions> : null}
    </StateNotice.Content>
  </StateNotice.Root>
)
