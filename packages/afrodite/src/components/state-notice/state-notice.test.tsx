import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { Chart } from '../chart/index.tsx'
import { StateNotice, type StateNoticeTone } from './index.tsx'

const notice = (tone: StateNoticeTone) =>
  render(
    <StateNotice.Root framed tone={tone}>
      <StateNotice.Illustration tone={tone} />
      <StateNotice.Content>
        <StateNotice.Title as="h2">Title</StateNotice.Title>
        <StateNotice.Text>Text</StateNotice.Text>
      </StateNotice.Content>
    </StateNotice.Root>,
  ).container

const drawing = (container: HTMLElement) =>
  container.querySelector('[data-tag="state-notice:illustration"]') as HTMLElement

describe('StateNotice', () => {
  it('empty: the plain fan of three cards, no icon, hidden from assistive tech', async () => {
    const container = notice('empty')

    expect(drawing(container)).toHaveAttribute('aria-hidden', 'true')
    expect(drawing(container).children).toHaveLength(3)
    expect(drawing(container).querySelector('svg')).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toBeInTheDocument()
    expect((await axe(container)).violations).toEqual([])
  })

  it.each([
    ['error', 'cloud-off'],
    ['forbidden', 'lock-keyhole'],
  ] as const)('%s: the same fan with a warning badge on the front card', async (tone, icon) => {
    const container = notice(tone)

    expect(drawing(container).children).toHaveLength(3)
    expect(drawing(container).lastElementChild?.querySelector(`[data-icon="${icon}"]`)).not.toBeNull()
    expect(drawing(container).querySelector('.bg-accent-subtle')).toBeNull()
    expect((await axe(container)).violations).toEqual([])
  })

  it('charts: the same fan, with no box inside the chart card', () => {
    const { container } = render(<Chart.Empty title="Sem dados">No período.</Chart.Empty>)

    expect(drawing(container).children).toHaveLength(3)
    expect(container.firstElementChild).not.toHaveClass('card')
    expect(container.firstElementChild).toHaveAttribute('data-scale', 'compact')
  })
})
