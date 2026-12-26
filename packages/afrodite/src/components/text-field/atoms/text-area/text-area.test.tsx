import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TextFieldTextArea } from './text-area.tsx'

describe('TextFieldTextArea', () => {
  it('nasce com uma linha — a altura vem do conteúdo, não de `rows`', () => {
    render(<TextFieldTextArea value="" onChange={() => {}} aria-label="AIT" />)

    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '1')
  })

  it('a réplica que dimensiona a linha acompanha o valor', () => {
    const { container, rerender } = render(
      <TextFieldTextArea value="Sesc" onChange={() => {}} aria-label="Labels" />,
    )
    const replica = container.querySelector('[aria-hidden="true"]')

    // O espaço no fim é o que dá altura à linha recém-aberta pelo Enter.
    expect(replica).toHaveTextContent('Sesc')

    rerender(<TextFieldTextArea value={'Sesc\nAurora'} onChange={() => {}} aria-label="Labels" />)
    expect(replica?.textContent).toBe('Sesc\nAurora ')
  })

  it('estado inválido é anunciado, não só colorido', () => {
    render(<TextFieldTextArea value="x" invalid onChange={() => {}} aria-label="Labels" />)

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })
})
