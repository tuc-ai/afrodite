import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Tooltip } from './index.tsx'

describe('Tooltip', () => {
  it('não deixa nada no documento enquanto está fechado', () => {
    render(
      <Tooltip.Root content="Exportar">
        <button type="button">Ação</button>
      </Tooltip.Root>,
    )

    // Regression: mounted with `opacity-0` it still occupied space and the page got a horizontal scrollbar.
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-describedby')
  })

  it('abre no hover, na camada de cima do navegador', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip.Root content="Exportar">
        <button type="button">Ação</button>
      </Tooltip.Root>,
    )

    await user.hover(screen.getByRole('button'))

    const tooltip = screen.getByRole('tooltip')
    expect(tooltip).toHaveTextContent('Exportar')
    expect(tooltip).toHaveAttribute('popover', 'manual')
  })

  it('descreve o PRÓPRIO gatilho enquanto aberto e some ao sair', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip.Root content="Exportar">
        <button type="button">Ação</button>
      </Tooltip.Root>,
    )
    const trigger = screen.getByRole('button')

    await user.hover(trigger)
    expect(trigger).toHaveAccessibleDescription('Exportar')

    await user.unhover(trigger)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('abre no foco e fecha no Escape sem tirar o foco do gatilho', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip.Root content="Exportar">
        <button type="button">Ação</button>
      </Tooltip.Root>,
    )

    await user.tab()
    expect(screen.getByRole('tooltip')).toHaveTextContent('Exportar')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    expect(screen.getByRole('button')).toHaveFocus()
  })

  it('a estrutura não depende de o filho ser um elemento clonável', () => {
    const asElement = render(
      <Tooltip.Root content="Ver veículo">
        <a href="/labels/1">Abrir</a>
      </Tooltip.Root>,
    )
    const html = asElement.container.innerHTML
    asElement.unmount()

    const notCloneable = render(
      <Tooltip.Root content="Ver veículo">
        {[
          <a key="link" href="/labels/1">
            Abrir
          </a>,
        ]}
      </Tooltip.Root>,
    )

    expect(notCloneable.container.innerHTML).toBe(html)
  })

  it('sem elemento para clonar, a descrição vai na âncora enquanto aberto', async () => {
    const user = userEvent.setup()
    const { container } = render(<Tooltip.Root content="Exportar">Ação</Tooltip.Root>)
    const anchor = container.firstElementChild as HTMLElement

    await user.hover(anchor)

    expect(anchor).toHaveAccessibleDescription('Exportar')
  })

  it('sem conteúdo, renderiza só o filho', () => {
    render(
      <Tooltip.Root content={null}>
        <button type="button">Ação</button>
      </Tooltip.Root>,
    )

    expect(screen.getByRole('button')).toBeInTheDocument()
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
})
