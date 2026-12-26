import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TableFeedbackState } from './state.tsx'

describe('TableFeedbackState', () => {
  it('is the shared StateNotice, with no box of its own and the drawing hidden', () => {
    const { container } = render(
      <TableFeedbackState tone="empty" title="Nenhum termo ainda" description="Crie o primeiro." />,
    )

    const root = container.querySelector('[data-tag="state-notice:root"]')
    expect(root).toHaveTextContent('Nenhum termo aindaCrie o primeiro.')
    expect(root).not.toHaveClass('card')
    expect(container.querySelector('[data-tag="state-notice:illustration"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('tells empty from no results and renders the action', () => {
    const { container } = render(
      <TableFeedbackState tone="no-results" title="Nada" action={<button type="button">Limpar</button>} />,
    )

    expect(container.firstElementChild).toHaveAttribute('data-state', 'no-results')
    expect(screen.getByRole('button', { name: 'Limpar' })).toBeInTheDocument()
  })
})
