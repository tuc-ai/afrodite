import { render, screen, within } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChartColumns } from './columns.tsx'

const LABELS = ['jul.', 'ago.']
const SERIES = [{ key: 'orders', label: 'Pedidos', values: [5, 2] }]

describe('ChartColumns', () => {
  it('formata o eixo com o locale explícito — "2,5" em pt-BR, no servidor e no navegador', () => {
    const html = renderToString(<ChartColumns labels={LABELS} series={SERIES} locale="pt-BR" />)
    expect(html).toContain('2,5')
    expect(html).not.toContain('2.5')

    render(<ChartColumns labels={LABELS} series={SERIES} locale="pt-BR" />)
    expect(screen.getByText('2,5')).toBeInTheDocument()
  })

  it('segue o locale pedido (en-US) e cede a vez ao `formatValue` do consumidor', () => {
    const { unmount } = render(<ChartColumns labels={LABELS} series={SERIES} locale="en-US" />)
    expect(screen.getByText('2.5')).toBeInTheDocument()
    unmount()

    render(
      <ChartColumns labels={LABELS} series={SERIES} locale="pt-BR" formatValue={(value) => `#${value}`} />,
    )
    expect(screen.getByText('#2.5')).toBeInTheDocument()
  })

  it('expõe uma tabela oculta com uma linha por coluna (rótulo e valor formatado) e o caption', () => {
    render(
      <ChartColumns
        labels={LABELS}
        series={[...SERIES, { key: 'returns', label: 'Devoluções', values: [1500, 0] }]}
        locale="pt-BR"
        caption="Pedidos por mês"
      />,
    )
    const table = screen.getByRole('table', { name: 'Pedidos por mês' })
    const rows = within(table).getAllByRole('row')
    expect(rows).toHaveLength(3)
    expect(
      within(rows[0] as HTMLElement)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Pedidos', 'Devoluções'])
    expect(within(rows[1] as HTMLElement).getByRole('rowheader')).toHaveTextContent('jul.')
    expect(
      within(rows[1] as HTMLElement)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    ).toEqual(['5', '1.500'])
    expect(within(rows[2] as HTMLElement).getByRole('rowheader')).toHaveTextContent('ago.')
    expect(
      within(rows[2] as HTMLElement)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    ).toEqual(['2', '0'])
  })

  it('usa o aria-label como caption quando não há `caption`, e fica sem caption quando não há nenhum', () => {
    const { unmount } = render(<ChartColumns labels={LABELS} series={SERIES} aria-label="Pedidos" />)
    expect(screen.getByRole('table', { name: 'Pedidos' })).toBeInTheDocument()
    unmount()

    const { container } = render(<ChartColumns labels={LABELS} series={SERIES} />)
    expect(container.querySelector('caption')).toBeNull()
    expect(screen.getAllByRole('row')).toHaveLength(3)
  })
})
