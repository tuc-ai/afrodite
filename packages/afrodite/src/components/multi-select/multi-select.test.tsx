import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { renderWithTheme } from '../../../test/render-with-theme.tsx'
import { MultiSelect, type MultiSelectProps } from './index.tsx'

const OPTIONS = [
  { value: 'PAID', label: 'Paga', count: 15172 },
  { value: 'CHARGED', label: 'Cobrada', count: 13134 },
  { value: 'PENDING', label: 'Pendente', count: 4392 },
]

const LABELS: MultiSelectProps['labels'] = {
  selected: (count) => `${count} selecionados`,
  clear: 'Limpar seleção',
  search: 'Buscar opção',
  empty: 'Nenhuma opção encontrada',
}

/** A composição canônica do `MultiSelect`, com as mesmas props no `Root`. */
const Composed = (props: Omit<MultiSelectProps, 'children'>) => (
  <MultiSelect.Root {...props}>
    <MultiSelect.Label />
    <MultiSelect.Trigger />
    <MultiSelect.Panel>
      <MultiSelect.Search />
      <MultiSelect.List />
      <MultiSelect.Footer />
    </MultiSelect.Panel>
  </MultiSelect.Root>
)

const renderSelect = (props: Partial<MultiSelectProps> = {}, theme: 'light' | 'dark' = 'light') =>
  renderWithTheme(
    <Composed
      label="Status"
      placeholder="Selecione os status"
      options={OPTIONS}
      value={[]}
      onChange={() => {}}
      locale="pt-BR"
      labels={LABELS}
      {...props}
    />,
    { theme },
  )

describe('MultiSelect', () => {
  it('fechado mostra o placeholder e nada do painel', () => {
    renderSelect()

    const trigger = screen.getByRole('button', { name: 'Status' })
    expect(trigger).toHaveTextContent('Selecione os status')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('abre um painel com uma checkbox por opção, contagem incluída', async () => {
    const user = userEvent.setup()
    renderSelect()

    await user.click(screen.getByRole('button', { name: 'Status' }))

    const dialog = screen.getByRole('dialog', { name: 'Status' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox')).toHaveLength(3)
    expect(screen.getByRole('checkbox', { name: /Paga/ })).not.toBeChecked()
    expect(dialog).toHaveTextContent('15.172')
  })

  it('marcar e desmarcar devolvem a lista inteira, nunca o item isolado', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderSelect({ value: ['PAID'], onChange })

    await user.click(screen.getByRole('button', { name: 'Status' }))
    await user.click(screen.getByRole('checkbox', { name: /Cobrada/ }))
    expect(onChange).toHaveBeenLastCalledWith(['PAID', 'CHARGED'])

    await user.click(screen.getByRole('checkbox', { name: /Paga/ }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('o gatilho resume: um rótulo com um selecionado, contagem com vários', () => {
    const { rerender } = renderSelect({ value: ['PAID'] })
    expect(screen.getByRole('button', { name: 'Status' })).toHaveTextContent('Paga')

    rerender(
      <Composed
        label="Status"
        placeholder="Selecione os status"
        options={OPTIONS}
        value={['PAID', 'CHARGED']}
        onChange={() => {}}
        locale="pt-BR"
        labels={LABELS}
      />,
    )
    expect(screen.getByRole('button', { name: 'Status' })).toHaveTextContent('2 selecionados')
  })

  it('valor fora das opções continua visível e desmarcável', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderSelect({ value: ['LEGACY'], onChange })

    await user.click(screen.getByRole('button', { name: 'Status' }))

    const orphan = screen.getByRole('checkbox', { name: /LEGACY/ })
    expect(orphan).toBeChecked()
    await user.click(orphan)
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('limpar zera a seleção de uma vez', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderSelect({ value: ['PAID', 'CHARGED'], onChange })

    await user.click(screen.getByRole('button', { name: 'Status' }))
    await user.click(screen.getByRole('button', { name: 'Limpar seleção' }))

    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('a busca filtra por rótulo e descrição e avisa quando nada bate', async () => {
    const user = userEvent.setup()
    renderSelect({
      searchable: true,
      options: [
        { value: '745-50', label: '745-50', description: 'Transitar em velocidade superior' },
        { value: '518-51', label: '518-51', description: 'Estacionar em local proibido' },
      ],
    })

    await user.click(screen.getByRole('button', { name: 'Status' }))
    await user.type(screen.getByRole('searchbox', { name: 'Buscar opção' }), 'velocidade')

    expect(screen.getAllByRole('checkbox')).toHaveLength(1)
    expect(screen.getByRole('checkbox', { name: /745-50/ })).toBeInTheDocument()

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar opção' }))
    await user.type(screen.getByRole('searchbox', { name: 'Buscar opção' }), 'zzz')
    expect(screen.getByText('Nenhuma opção encontrada')).toBeInTheDocument()
  })

  it('Escape fecha o painel', async () => {
    const user = userEvent.setup()
    renderSelect()

    await user.click(screen.getByRole('button', { name: 'Status' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it.each(['light', 'dark'] as const)('sem violações de a11y no tema %s, fechado e aberto', async (theme) => {
    const user = userEvent.setup()
    const { container } = renderSelect({ value: ['PAID'] }, theme)

    expect(await axe(container)).toHaveNoViolations()

    await user.click(screen.getByRole('button', { name: 'Status' }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('MultiSelect inline', () => {
  const Inline = ({
    appearance,
    orientation,
    disabled,
  }: {
    appearance?: 'boxed' | 'inline'
    orientation?: 'vertical' | 'horizontal'
    disabled?: boolean
  }) => (
    <MultiSelect.Root
      label="Status"
      placeholder="Selecione os status"
      options={OPTIONS}
      value={[]}
      onChange={() => {}}
      locale="pt-BR"
      labels={LABELS}
      orientation={orientation}
    >
      <MultiSelect.Label />
      <MultiSelect.Trigger appearance={appearance} disabled={disabled} />
      <MultiSelect.Panel>
        <MultiSelect.List />
      </MultiSelect.Panel>
    </MultiSelect.Root>
  )

  it('sem `appearance` renderiza igual ao `boxed` explícito', () => {
    const { container, rerender } = renderWithTheme(<Inline />)
    const boxed = container.innerHTML
    rerender(<Inline appearance="boxed" orientation="vertical" />)
    expect(container.innerHTML).toBe(boxed)
  })

  it('inline: sem borda nem fundo em repouso, fundo no hover; horizontal mantém o rótulo', () => {
    renderWithTheme(<Inline appearance="inline" orientation="horizontal" />)

    const trigger = screen.getByRole('button', { name: 'Status' })
    expect(trigger).toHaveClass('border-transparent', 'bg-transparent', 'enabled:hover:bg-surface-sunken')
    expect(trigger).not.toHaveClass('border-border', 'bg-surface')
    expect(trigger.querySelector('svg:last-of-type')).toHaveClass(
      'opacity-0',
      'group-hover/trigger:opacity-100',
    )
    expect(trigger.parentElement).toHaveClass('grid')
  })

  it('inline desabilitado é texto: sem hover e sem chevron', () => {
    renderWithTheme(<Inline appearance="inline" disabled />)
    const trigger = screen.getByRole('button', { name: 'Status' })
    expect(trigger).toBeDisabled()
    expect(trigger).toHaveClass('disabled:cursor-default')
    expect(trigger.querySelector('svg:last-of-type')).toHaveClass('group-disabled/trigger:hidden')
  })
})

describe('MultiSelect chips', () => {
  const CHIP_LABELS: MultiSelectProps['labels'] = {
    ...LABELS,
    more: (count) => `+${count}`,
    moreLabel: (count) => `Mais ${count} selecionados`,
  }

  const Chips = ({ value, chips }: { value: string[]; chips?: boolean }) => (
    <MultiSelect.Root
      label="Status"
      placeholder="Selecione os status"
      options={[...OPTIONS, { value: 'LATE', label: 'Atrasada' }]}
      value={value}
      onChange={() => {}}
      locale="pt-BR"
      labels={CHIP_LABELS}
    >
      <MultiSelect.Label />
      <MultiSelect.Trigger chips={chips} />
      <MultiSelect.Panel>
        <MultiSelect.List />
      </MultiSelect.Panel>
    </MultiSelect.Root>
  )

  const visibleChips = (container: HTMLElement) =>
    [...container.querySelectorAll('[data-tag="chip:root"]')].map((chip) => chip.textContent)

  it('3+ selecionados: dois chips e um +N fora do gatilho, com tooltip no hover', async () => {
    const user = userEvent.setup()
    const { container } = renderWithTheme(<Chips chips value={['PAID', 'CHARGED', 'PENDING', 'LATE']} />)

    expect(visibleChips(container)).toEqual(['Paga', 'Cobrada'])
    const trigger = screen.getByRole('button', { name: 'Status' })
    const more = screen.getByRole('button', { name: 'Mais 2 selecionados' })
    expect(more).toHaveTextContent('+2')
    expect(trigger).not.toContainElement(more)

    await user.hover(more)
    expect(screen.getByRole('tooltip')).toHaveTextContent('Pendente e Atrasada')
    await user.unhover(more)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('o +N é alcançável pelo teclado e o foco abre o tooltip', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Chips chips value={['PAID', 'CHARGED', 'PENDING']} />)

    await user.tab()
    expect(screen.getByRole('button', { name: 'Status' })).toHaveFocus()
    await user.tab()
    const more = screen.getByRole('button', { name: 'Mais 1 selecionados' })
    expect(more).toHaveFocus()
    expect(screen.getByRole('tooltip')).toHaveTextContent('Pendente')
    expect(more).toHaveAccessibleDescription('Pendente')
  })

  it('clicar no +N alterna o painel como o gatilho', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Chips chips value={['PAID', 'CHARGED', 'PENDING']} />)

    await user.click(screen.getByRole('button', { name: 'Mais 1 selecionados' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Status' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('até 2 selecionados não há +N; sem seleção mostra o placeholder', () => {
    const { container, rerender } = renderWithTheme(<Chips chips value={['PAID', 'CHARGED']} />)
    expect(visibleChips(container)).toEqual(['Paga', 'Cobrada'])
    expect(container.querySelector('[data-tag="multi-select:more"]')).toBeNull()

    rerender(<Chips chips value={[]} />)
    expect(visibleChips(container)).toEqual([])
    expect(screen.getByRole('button', { name: 'Status' })).toHaveTextContent('Selecione os status')
  })

  it('sem `chips` renderiza igual a hoje: texto e contagem, sem chips', () => {
    const { container, rerender } = renderWithTheme(
      <Chips chips={false} value={['PAID', 'CHARGED', 'PENDING']} />,
    )
    const plain = container.innerHTML
    expect(visibleChips(container)).toEqual([])
    expect(screen.getByRole('button', { name: 'Status' })).toHaveTextContent('3 selecionados3')

    rerender(<Chips value={['PAID', 'CHARGED', 'PENDING']} />)
    expect(container.innerHTML).toBe(plain)
  })

  it.each(['light', 'dark'] as const)('chips sem violações de a11y no tema %s', async (theme) => {
    const { container } = renderWithTheme(<Chips chips value={['PAID', 'CHARGED', 'PENDING']} />, { theme })
    expect(await axe(container)).toHaveNoViolations()
  })
})
