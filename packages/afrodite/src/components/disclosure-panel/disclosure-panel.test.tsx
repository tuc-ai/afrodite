import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FC } from 'react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { DisclosurePanel, parseDisclosureCookie } from './index.tsx'

const Panel: FC = () => (
  <DisclosurePanel.Root id="test-panel">
    <DisclosurePanel.Toggle showLabel="Mostrar painel" hideLabel="Ocultar painel" />
    <DisclosurePanel.Content>
      <p>Indicadores do período</p>
    </DisclosurePanel.Content>
  </DisclosurePanel.Root>
)

describe('DisclosurePanel', () => {
  it('oculta e mostra o painel sem remover seu conteúdo do DOM', async () => {
    const user = userEvent.setup()
    render(<Panel />)

    const toggle = screen.getByRole('button', { name: 'Ocultar painel' })
    const panel = screen.getByText('Indicadores do período').closest('[data-state]')

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAttribute('aria-controls', 'test-panel')
    expect(panel).toHaveAttribute('id', 'test-panel')
    expect(panel).toHaveAttribute('data-state', 'open')

    await user.click(toggle)

    expect(screen.getByRole('button', { name: 'Mostrar painel' })).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('data-state', 'closed')
    expect(panel).toHaveAttribute('inert')

    await user.click(screen.getByRole('button', { name: 'Mostrar painel' }))

    expect(screen.getByRole('button', { name: 'Ocultar painel' })).toHaveAttribute('aria-expanded', 'true')
    expect(panel).toHaveAttribute('data-state', 'open')
  })

  it('começa no estado lido do cookie e grava a escolha nele ao alternar', async () => {
    const user = userEvent.setup()
    render(
      <DisclosurePanel.Root id="persisted" defaultExpanded={false} persistCookie="test_panel">
        <DisclosurePanel.Toggle showLabel="Mostrar painel" hideLabel="Ocultar painel" />
        <DisclosurePanel.Content>
          <p>Indicadores</p>
        </DisclosurePanel.Content>
      </DisclosurePanel.Root>,
    )

    expect(screen.getByText('Indicadores').closest('[data-state]')).toHaveAttribute('data-state', 'closed')
    await user.click(screen.getByRole('button', { name: 'Mostrar painel' }))
    expect(document.cookie).toContain('test_panel=open')
    await user.click(screen.getByRole('button', { name: 'Ocultar painel' }))
    expect(document.cookie).toContain('test_panel=closed')
  })

  it('lê o valor do cookie com o padrão para ausente ou desconhecido', () => {
    expect(parseDisclosureCookie('closed')).toBe(false)
    expect(parseDisclosureCookie('open', false)).toBe(true)
    expect(parseDisclosureCookie(undefined)).toBe(true)
    expect(parseDisclosureCookie('lixo', false)).toBe(false)
  })

  it.each(['light', 'dark'] as const)('não tem violação de acessibilidade no tema %s', async (theme) => {
    const { container } = render(
      <div className={theme === 'dark' ? 'dark' : undefined}>
        <Panel />
      </div>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
