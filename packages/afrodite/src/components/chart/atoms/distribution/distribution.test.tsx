import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ChartDistribution } from './distribution.tsx'

const SLICES = [
  { key: 'paid', label: 'Paga', value: 75 },
  { key: 'pending', label: 'Pendente', value: 25 },
]

describe('ChartDistribution', () => {
  it('expõe rótulo, contagem e percentual de cada segmento no aria-label', () => {
    render(<ChartDistribution slices={SLICES} totalLabel="Total" />)

    const bar = screen.getByRole('img')
    expect(bar).toHaveAccessibleName('Total: 100, Paga: 75 (75%), Pendente: 25 (25%)')
  })

  it('legenda mostra rótulo, valor formatado e percentual — nunca só a cor', () => {
    render(<ChartDistribution slices={SLICES} formatValue={(value) => `#${value}`} />)

    expect(screen.getByText('Paga')).toBeInTheDocument()
    expect(screen.getByText('#75')).toBeInTheDocument()
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('25%')).toBeInTheDocument()
  })

  it('legenda em grade: duas por linha, sem perder rótulo, valor e percentual', () => {
    render(
      <ChartDistribution
        slices={[...SLICES, { key: 'exempt', label: 'Isenta', value: 10 }]}
        formatValue={(value) => `#${value}`}
        legendLayout="grid"
      />,
    )

    const legend = screen.getByRole('list')
    expect(legend).toHaveClass('grid-cols-2')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText('Isenta')).toBeInTheDocument()
    expect(screen.getByText('#10')).toBeInTheDocument()
    expect(screen.getByText('9%')).toBeInTheDocument()
  })

  it('total zero devolve null — o consumidor decide o estado vazio', () => {
    const { container } = render(<ChartDistribution slices={[{ key: 'paid', label: 'Paga', value: 0 }]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('categoria com valor 0 fica fora da barra mas mantém a cor na legenda', () => {
    render(<ChartDistribution slices={[...SLICES, { key: 'none', label: 'Cancelada', value: 0 }]} />)

    // Dois segmentos na barra…
    const bar = screen.getByRole('img')
    expect(bar.childElementCount).toBe(2)
    // …mas três itens de legenda.
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })
})
