import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { PageFeedback } from '../../index.tsx'

describe('PageFeedback.Section', () => {
  it('unavailable anuncia como alerta, título h2 e sem selo numérico quando não há code', async () => {
    const { container } = render(
      <PageFeedback.Section
        variant="unavailable"
        eyebrow="Serviço indisponível"
        title="Não foi possível carregar."
        description="Tente de novo em instantes."
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível carregar.')
    expect(screen.getByRole('heading', { level: 2, name: 'Não foi possível carregar.' })).toBeInTheDocument()
    expect(container.querySelector('[data-tag="page-feedback:illustration"]')).toHaveTextContent(/^$/)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('os outros estados não interrompem o leitor de tela; com code, o selo aparece', () => {
    const { container } = render(
      <PageFeedback.Section variant="not-found" title="Nada por aqui." code="404" />,
    )

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(container.querySelector('[data-tag="page-feedback:illustration"]')).toHaveTextContent('404')
  })
})
