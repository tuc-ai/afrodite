import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ChartScatter, type ScatterDatum } from './scatter.tsx'

const POINTS: ScatterDatum[] = [
  { id: 'a', x: 10, y: 3, label: 'KOV-1' },
  { id: 'b', x: 20, y: 7, label: 'KOV-2' },
  { id: 'c', x: 30, y: 1, label: 'KOV-3' },
]

const BASE = {
  label: 'Cycle time',
  xLabel: 'Closed',
  yLabel: 'Days',
  emptyTitle: 'No done cards',
  emptyDescription: 'Close a card to see its cycle time.',
  locale: 'en-US',
  formatX: (value: number) => `d${value}`,
}

describe('ChartScatter', () => {
  it('renders y and x tick labels and one named point per datum', () => {
    render(<ChartScatter {...BASE} points={POINTS} />)

    expect(screen.getAllByText('0').length).toBeGreaterThan(0)
    expect(screen.getAllByText('d10').length).toBeGreaterThan(0)
    expect(screen.getAllByText('d30').length).toBeGreaterThan(0)

    const group = screen.getByRole('group', { name: 'Cycle time' })
    expect(within(group).getAllByRole('button')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'KOV-2, Closed: d20, Days: 7' })).toBeInTheDocument()
  })

  it('renders the empty state when there are no points', () => {
    render(<ChartScatter {...BASE} points={[]} />)

    expect(screen.getByText('No done cards')).toBeInTheDocument()
    expect(screen.queryByRole('group')).not.toBeInTheDocument()
  })

  it('shows the tooltip on hover and on focus', async () => {
    render(<ChartScatter {...BASE} points={POINTS} />)
    const point = screen.getByRole('button', { name: /KOV-1/ })

    fireEvent.mouseEnter(point)
    expect(screen.getByRole('tooltip')).toHaveTextContent('KOV-1')
    fireEvent.mouseLeave(point)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    await userEvent.tab()
    expect(point).toHaveFocus()
    expect(screen.getByRole('tooltip')).toHaveTextContent('KOV-1')
  })

  it('fires onPointClick on click and on Enter, and walks points with the arrow keys', async () => {
    const onPointClick = vi.fn()
    const user = userEvent.setup()
    render(<ChartScatter {...BASE} points={POINTS} onPointClick={onPointClick} />)

    await user.click(screen.getByRole('button', { name: /KOV-3/ }))
    expect(onPointClick).toHaveBeenLastCalledWith(POINTS[2])

    await user.keyboard('{Home}{ArrowRight}')
    expect(screen.getByRole('button', { name: /KOV-2/ })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onPointClick).toHaveBeenLastCalledWith(POINTS[1])
    expect(onPointClick).toHaveBeenCalledTimes(2)
  })
})
