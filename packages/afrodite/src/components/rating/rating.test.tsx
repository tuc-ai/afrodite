import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { renderWithTheme } from '../../../test/render-with-theme.tsx'
import { Rating } from './index.tsx'

describe('Rating', () => {
  it('é uma imagem com a nota por extenso; as estrelas não são lidas uma a uma', () => {
    renderWithTheme(
      <Rating.Root value={4.6} label="Nota 4,6 de 5" size="sm">
        <Rating.Count>4,6 · 8</Rating.Count>
      </Rating.Root>,
    )

    expect(screen.getByRole('img', { name: 'Nota 4,6 de 5' })).toBeInTheDocument()
    expect(screen.getByText('4,6 · 8')).toBeInTheDocument()
  })

  it('pinta as estrelas pela fração (a quinta em 60%)', () => {
    const { container } = renderWithTheme(<Rating.Root value={4.6} label="Nota 4,6 de 5" />)
    const stars = container.querySelectorAll('[data-tag="rating:star"]')

    expect(stars).toHaveLength(5)
    expect((stars[4] as HTMLElement).style.getPropertyValue('--fill')).toBe('60%')
    expect((stars[0] as HTMLElement).style.getPropertyValue('--fill')).toBe('100%')
  })

  it('sem nota: cinco estrelas vazias', () => {
    const { container } = renderWithTheme(<Rating.Root value={null} label="Sem avaliações" />)
    const fills = [...container.querySelectorAll<HTMLElement>('[data-tag="rating:star"]')].map((star) =>
      star.style.getPropertyValue('--fill'),
    )
    expect(fills).toEqual(['0%', '0%', '0%', '0%', '0%'])
  })

  it.each(['light', 'dark'] as const)('sem violações de acessibilidade no tema %s', async (theme) => {
    const { container } = renderWithTheme(
      <Rating.Root value={3.5} label="Nota 3,5 de 5" size="lg">
        <Rating.Count>3,5 · 12</Rating.Count>
      </Rating.Root>,
      { theme },
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
