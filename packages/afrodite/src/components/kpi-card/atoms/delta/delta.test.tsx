import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { KpiCardCard } from '../card/card.tsx'
import { KpiCardDelta } from './delta.tsx'

const tag = (container: HTMLElement, name: string) => container.querySelector(`[data-tag="kpi-card:${name}"]`)

describe('KpiCard.Delta', () => {
  it.each([
    ['up', 'positive', 'text-success-subtle-content', true],
    ['down', 'negative', 'text-danger-subtle-content', true],
    ['flat', 'neutral', 'text-content-muted', false],
    ['none', 'neutral', 'text-content-muted', false],
  ] as const)('trend %s / tone %s pinta %s e seta=%s', (trend, tone, color, arrow) => {
    const { container } = render(
      <KpiCardDelta trend={trend} tone={tone} label="vs período anterior">
        +1,2 d
      </KpiCardDelta>,
    )
    const root = tag(container, 'delta')

    expect(root).toHaveClass(color)
    expect(root).toHaveAttribute('data-trend', trend)
    expect(Boolean(root?.querySelector('svg[aria-hidden="true"]'))).toBe(arrow)
  })

  it('lê o contexto junto da variação', () => {
    const { container } = render(
      <KpiCardDelta trend="down" tone="positive" label="vs período anterior">
        -0,5 d
      </KpiCardDelta>,
    )

    expect(tag(container, 'delta')).toHaveTextContent('-0,5 d vs período anterior')
  })

  it('no card, fica fora da troca e sobe a faixa do herói', () => {
    const { container } = render(
      <KpiCardCard
        label="Lead time"
        value="4,1 d"
        description="Mediana do fechamento."
        delta={
          <KpiCardDelta trend="up" tone="negative" label="vs período anterior">
            +1,2 d
          </KpiCardDelta>
        }
      />,
    )

    expect(tag(container, 'hero')?.contains(tag(container, 'delta'))).toBe(false)
    expect(tag(container, 'description')?.contains(tag(container, 'delta'))).toBe(false)
    expect(tag(container, 'hero')).toHaveClass('bottom-12')
    expect(tag(container, 'description')).toHaveClass('bottom-12')
    expect(tag(container, 'frame')).toHaveClass('min-h-24')
  })

  it('sem delta, o card fica como antes', () => {
    const { container } = render(<KpiCardCard label="Lead time" value="4,1 d" description="Mediana." />)

    expect(tag(container, 'delta')).toBeNull()
    expect(tag(container, 'hero')).toHaveClass('bottom-7')
    expect(tag(container, 'frame')).toHaveClass('min-h-19')
    expect(screen.getByText('4,1 d')).toBeVisible()
  })

  it.each(['light', 'dark'] as const)('não tem violação de acessibilidade no tema %s', async (theme) => {
    const { container } = render(
      <div className={theme === 'dark' ? 'dark' : undefined}>
        <KpiCardCard
          label="Vazão"
          value="12"
          href="/crm/boards"
          hrefLabel="Ver cards fechados"
          delta={
            <KpiCardDelta trend="up" tone="positive" label="vs período anterior">
              +3
            </KpiCardDelta>
          }
        />
      </div>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
