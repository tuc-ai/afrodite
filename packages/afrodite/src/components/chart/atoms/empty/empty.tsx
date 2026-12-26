import type { FC, ReactNode } from 'react'
import { StateNotice } from '../../../state-notice/index.tsx'

export type ChartEmptyProps = {
  title: string
  /** Descrição/apoio (o texto que explica o porquê ou o que fazer). */
  children: ReactNode
  /** A strip on the page, with no chart card around (a KPI row that did not load). */
  framed?: boolean
  className?: string
}

/**
 * The standard empty state of the charts: the compact `StateNotice` in the empty tone, unframed (the chart
 * card is already the box).
 */
export const ChartEmpty: FC<ChartEmptyProps> = ({ title, children, framed, className }) => (
  <StateNotice.Root tone="empty" scale="compact" framed={framed} className={className}>
    <StateNotice.Illustration tone="empty" />
    <StateNotice.Content>
      <StateNotice.Title>{title}</StateNotice.Title>
      {children ? <StateNotice.Text>{children}</StateNotice.Text> : null}
    </StateNotice.Content>
  </StateNotice.Root>
)
