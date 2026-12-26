import { Checkbox } from '../checkbox/index.tsx'
import { TableActionButtonRoot } from './atoms/action/button/root.tsx'
import { TableActionButtonText } from './atoms/action/button/text.tsx'
import { TableActionIcon } from './atoms/action/icon/root.tsx'
import { TableFeedbackState } from './atoms/feedback/state.tsx'
import { TableLoadingIcon } from './atoms/loading/icon.tsx'
import { TableLoadingRoot } from './atoms/loading/root.ts'
import { TableLoadingText } from './atoms/loading/text.tsx'
import { TableRoot } from './atoms/root/root.tsx'
import { TableScroll } from './atoms/root/scroll.tsx'
import { TableBodyCell } from './atoms/tbody/cell.tsx'
import { TableBodyRoot } from './atoms/tbody/root.tsx'
import { TableBodyRow } from './atoms/tbody/row.tsx'
import { TableFooterCell } from './atoms/tfoot/cell.tsx'
import { TableFooterRoot } from './atoms/tfoot/root.tsx'
import { TableFooterRow } from './atoms/tfoot/row.tsx'
import { TableHeaderCell } from './atoms/thead/cell.tsx'
import { TableHeaderIcon } from './atoms/thead/icon.tsx'
import { TableHeaderRoot } from './atoms/thead/root.tsx'
import { TableHeaderRow } from './atoms/thead/row.tsx'
import { TableHeaderSort } from './atoms/thead/sort.tsx'
import { TableTypographyHeading } from './atoms/typographies/heading.tsx'
import { TableTypographyLabel } from './atoms/typographies/label.tsx'
import { TableTypographyText } from './atoms/typographies/text.tsx'
import { TableWrapper } from './atoms/wrapper/wrapper.tsx'

export const Table = {
  Root: TableRoot,
  Scroll: TableScroll,
  Wrapper: TableWrapper,

  Header: {
    Root: TableHeaderRoot,
    Row: TableHeaderRow,
    Cell: TableHeaderCell,
    Icon: TableHeaderIcon,
    /** Controlled sort button; see `ariaSort`. */
    Sort: TableHeaderSort,
  },

  Body: {
    Root: TableBodyRoot,
    Row: TableBodyRow,
    Cell: TableBodyCell,
  },

  Footer: {
    Root: TableFooterRoot,
    Row: TableFooterRow,
    Cell: TableFooterCell,
  },

  Typography: {
    Text: TableTypographyText,
    Heading: TableTypographyHeading,
    Label: TableTypographyLabel,
  },

  Action: {
    Checkbox,
    Button: {
      Root: TableActionButtonRoot,
      Text: TableActionButtonText,
    },
    Icon: TableActionIcon,
  },

  Feedback: {
    /** The states without rows (empty, no results): the `StateNotice` with no box of its own. */
    State: TableFeedbackState,
  },

  Loading: {
    Root: TableLoadingRoot,
    Icon: TableLoadingIcon,
    Text: TableLoadingText,
  },
}

export type { TableStateTone } from './atoms/feedback/state.tsx'
export type { TableHeaderSortProps, TableSortDirection } from './atoms/thead/sort.tsx'
export { ariaSort } from './atoms/thead/sort.tsx'
export type { TableField, TableFieldSkeleton } from './table.field.ts'
