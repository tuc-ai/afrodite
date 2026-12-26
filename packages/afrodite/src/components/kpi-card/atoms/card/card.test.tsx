import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { KpiCardCard } from './card.tsx'

describe('KpiCard', () => {
  it('mantém a explicação dentro do card e não renderiza tooltip', () => {
    render(
      <KpiCardCard label="Membros em análise" value="1.284" description="Vínculos aguardando revisão." />,
    )

    expect(screen.getByRole('button', { name: 'Membros em análise' })).toBeInTheDocument()
    expect(screen.getByText('1.284')).toBeVisible()
    expect(screen.getByText('Vínculos aguardando revisão.')).toBeInTheDocument()
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('mostra a explicação por teclado e mantém foco visível no controle', async () => {
    const user = userEvent.setup()
    render(<KpiCardCard label="Criadas hoje" value="3" description="Labels criadas na data atual." />)

    await user.tab()

    expect(screen.getByRole('button', { name: 'Criadas hoje' })).toHaveFocus()
    expect(screen.getByText('Labels criadas na data atual.')).toBeInTheDocument()
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it.each(['light', 'dark'] as const)('não tem violação de acessibilidade no tema %s', async (theme) => {
    const { container } = render(
      <div className={theme === 'dark' ? 'dark' : undefined}>
        <KpiCardCard label="Labels ativas" value="47" description="Total recebido no período." />
      </div>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  describe('com href', () => {
    it('vira um link com nome próprio, lado a lado com o botão de informação — nunca um dentro do outro', () => {
      render(
        <KpiCardCard
          label="Pagamento pendente"
          value="R$ 1.822.148,31"
          description="Vínculos aguardando revisão."
          href="/labels/list?status=PENDING,ANALYSIS"
          hrefLabel="Filtrar a tabela por Pagamento pendente"
        />,
      )

      const link = screen.getByRole('link', { name: 'Filtrar a tabela por Pagamento pendente' })
      expect(link).toHaveAttribute('href', '/labels/list?status=PENDING,ANALYSIS')
      const info = screen.getByRole('button', { name: 'Pagamento pendente' })
      expect(link).not.toContainElement(info)
      expect(info).not.toContainElement(link)
      expect(screen.getByText('R$ 1.822.148,31')).toBeVisible()
    })

    it('marca o recorte ativo no link e no card', () => {
      render(
        <KpiCardCard
          label="Criadas hoje"
          value="401"
          href="/labels/list"
          hrefLabel="Remover o filtro"
          active
        />,
      )

      expect(screen.getByRole('link', { name: 'Remover o filtro' })).toHaveAttribute('aria-current', 'true')
      expect(screen.getByText('401').closest('[data-active="true"]')).not.toBeNull()
    })

    it.each(['light', 'dark'] as const)('não tem violação de acessibilidade no tema %s', async (theme) => {
      const { container } = render(
        <div className={theme === 'dark' ? 'dark' : undefined}>
          <KpiCardCard
            label="Criadas hoje"
            value="401"
            description="Labels criadas na data atual."
            href="/labels/list?createdFrom=2026-09-19"
            hrefLabel="Filtrar a tabela por Criadas hoje"
          />
        </div>,
      )

      expect(await axe(container)).toHaveNoViolations()
    })
  })
})
