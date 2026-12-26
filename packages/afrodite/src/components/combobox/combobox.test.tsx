import { act, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FormEvent, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { renderWithTheme } from '../../../test/render-with-theme.tsx'
import { Combobox, type ComboboxOption, type ComboboxProps, useCombobox } from './index.tsx'

const OPTIONS: ComboboxOption[] = [
  { value: 'vest', label: 'Vestuário', description: 'Aurora Store > Vestuário' },
  { value: 'cam', label: 'Camisetas', description: 'Aurora Store > Vestuário > Camisetas' },
  { value: 'ele', label: 'Elétrica', description: 'Serviços > Casa > Elétrica' },
]

const LABELS: ComboboxProps['labels'] = {
  empty: 'Nada encontrado.',
  loading: 'Buscando…',
  error: 'Não foi possível buscar.',
  clear: 'Limpar seleção',
  remove: (label) => `Remover ${label}`,
}

type Props = Partial<Omit<ComboboxProps, 'value' | 'onChange'>> & {
  initial?: string[]
  onChange?: (value: string[]) => void
}

const Harness = ({ initial = [], onChange, ...props }: Props) => {
  const [value, setValue] = useState<string[]>(initial)
  return (
    <Combobox.Field
      label="Categoria"
      placeholder="Busque a categoria"
      options={OPTIONS}
      labels={LABELS}
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        onChange?.(next)
      }}
    />
  )
}

describe('Combobox', () => {
  it('é um combobox com rótulo; abre a lista ao focar e filtra sem acento', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Harness />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    expect(input).toHaveAttribute('aria-expanded', 'false')

    await user.click(input)
    expect(input).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getAllByRole('option')).toHaveLength(3)

    await user.type(input, 'eletrica')
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'ElétricaServiços > Casa > Elétrica',
    ])
  })

  it('teclado: setas movem a opção ativa (aria-activedescendant), Enter escolhe e fecha', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness onChange={onChange} />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    await user.click(input)
    await user.keyboard('{ArrowDown}{ArrowDown}')

    const active = input.getAttribute('aria-activedescendant')
    expect(active).toBeTruthy()
    expect(document.getElementById(active ?? '')).toHaveTextContent('Camisetas')

    await user.keyboard('{Enter}')
    expect(onChange).toHaveBeenLastCalledWith(['cam'])
    expect(input).toHaveAttribute('aria-expanded', 'false')
    expect(input).toHaveValue('Camisetas')
  })

  it('Escape fecha sem escolher; limpar zera a seleção', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness initial={['vest']} onChange={onChange} />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    expect(input).toHaveValue('Vestuário')
    await user.click(input)
    await user.keyboard('{Escape}')
    expect(input).toHaveAttribute('aria-expanded', 'false')

    await user.click(screen.getByRole('button', { name: 'Limpar seleção' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('leading: decorativo na opção e no campo (único); clearable={false} esconde o limpar', async () => {
    const user = userEvent.setup()
    const options = OPTIONS.map((option) => ({
      ...option,
      leading: <i data-testid={`lead-${option.value}`} />,
    }))
    renderWithTheme(<Harness options={options} initial={['vest']} clearable={false} />)

    expect(screen.getByTestId('lead-vest').parentElement).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('button', { name: 'Limpar seleção' })).toBeNull()

    await user.click(screen.getByRole('combobox', { name: 'Categoria' }))
    expect(screen.getByRole('option', { name: /Camisetas/ })).toContainElement(screen.getByTestId('lead-cam'))
  })

  it('múltiplo: alterna opções, mostra os escolhidos com "remover" e mantém a lista aberta', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness multiple onChange={onChange} />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    await user.click(input)
    await user.click(screen.getByRole('option', { name: /^Vestuário/ }))
    await user.click(screen.getByRole('option', { name: /^Elétrica/ }))
    expect(onChange).toHaveBeenLastCalledWith(['vest', 'ele'])
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true')
    expect(screen.getByRole('option', { name: /^Vestuário/ })).toHaveAttribute('aria-selected', 'true')

    await user.click(screen.getByRole('button', { name: 'Remover Vestuário' }))
    expect(onChange).toHaveBeenLastCalledWith(['ele'])
  })

  it('busca assíncrona: só a última resposta vale; falha vira searchError anunciado', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const onSearch = vi
      .fn<(query: string) => Promise<readonly ComboboxOption[]>>()
      .mockImplementation(async (query) => OPTIONS.filter((option) => option.label.startsWith(query)))
    renderWithTheme(<Harness options={undefined} onSearch={onSearch} minQueryLength={2} />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    await user.click(input)
    await user.type(input, 'Ca')
    await act(async () => {
      vi.advanceTimersByTime(300)
    })
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    expect(onSearch).toHaveBeenCalledTimes(1)
    expect(onSearch).toHaveBeenLastCalledWith('Ca')

    onSearch.mockRejectedValueOnce(new Error('fora'))
    await user.type(input, 'm')
    await act(async () => {
      vi.advanceTimersByTime(300)
    })
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Não foi possível buscar.'))
    vi.useRealTimers()
  })

  describe('async search in flight', () => {
    const setup = () => {
      const onChange = vi.fn()
      const onSubmit = vi.fn((event: FormEvent) => event.preventDefault())
      const resolvers: ((options: readonly ComboboxOption[]) => void)[] = []
      const onSearch = vi.fn(
        (_query: string) => new Promise<readonly ComboboxOption[]>((resolve) => resolvers.push(resolve)),
      )
      /** Settles the last search, once it was asked for `query`. */
      const answer = async (query: string, options: readonly ComboboxOption[]) => {
        await waitFor(() => expect(onSearch).toHaveBeenLastCalledWith(query))
        await act(async () => resolvers.at(-1)?.(options))
      }
      renderWithTheme(
        <form onSubmit={onSubmit}>
          <Harness options={undefined} onSearch={onSearch} onChange={onChange} debounceMs={20} />
          <button type="submit">Salvar</button>
        </form>,
      )
      const input = screen.getByRole('combobox', { name: 'Categoria' })
      return { user: userEvent.setup(), input, onChange, onSubmit, onSearch, answer }
    }
    const [first, second, third] = OPTIONS as [ComboboxOption, ComboboxOption, ComboboxOption]

    it('Enter picks nothing and does not submit until the answer arrives, then picks its first option', async () => {
      const { user, input, onChange, onSubmit, answer } = setup()
      await user.click(input)
      await answer('', [first, second])
      expect(screen.getAllByRole('option')).toHaveLength(2)

      // Inside the delay: the options of the previous answer are still on screen.
      await user.type(input, 'x')
      expect(screen.getAllByRole('option')).toHaveLength(2)
      await user.keyboard('{Enter}')
      await user.keyboard('{ArrowDown}{Enter}')
      expect(onChange).not.toHaveBeenCalled()
      expect(onSubmit).not.toHaveBeenCalled()
      expect(input).not.toHaveAttribute('aria-activedescendant')

      await answer('x', [third])
      expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option').id)
      await user.keyboard('{Enter}')
      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith([third.value])
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('is pending from the very render of the keystroke, before any effect', async () => {
      const renders: [query: string, loading: boolean][] = []
      const Probe = () => {
        const { open, query, loading } = useCombobox()
        if (open) renders.push([query, loading])
        return null
      }
      let resolve: (options: readonly ComboboxOption[]) => void = () => {}
      const onSearch = () => new Promise<readonly ComboboxOption[]>((done) => (resolve = done))
      renderWithTheme(
        <Combobox.Root
          label="Categoria"
          labels={LABELS}
          value={[]}
          onChange={vi.fn()}
          onSearch={onSearch}
          debounceMs={0}
        >
          <Combobox.Label />
          <Combobox.Input />
          <Combobox.List />
          <Probe />
        </Combobox.Root>,
      )
      const user = userEvent.setup()
      const input = screen.getByRole('combobox', { name: 'Categoria' })
      await user.click(input)
      await act(async () => new Promise((done) => setTimeout(done, 5)))
      await act(async () => resolve([first]))
      expect(renders.at(-1)).toEqual(['', false])

      await user.type(input, 'x')
      const typed = renders.filter(([query]) => query === 'x')
      expect(typed.length).toBeGreaterThan(0)
      expect(typed.every(([, loading]) => loading)).toBe(true)
    })

    it('a click on an option still on screen picks it', async () => {
      const { user, input, onChange, answer } = setup()
      await user.click(input)
      await answer('', [first, second])
      await user.type(input, 'x')
      await user.click(screen.getByRole('option', { name: /^Camisetas/ }))
      expect(onChange).toHaveBeenCalledWith([second.value])
    })

    it('an answer that arrives after closing is dropped: reopening waits for its own', async () => {
      const { user, input, onChange, onSearch, answer } = setup()
      await user.click(input)
      await waitFor(() => expect(onSearch).toHaveBeenCalledTimes(1))
      await user.keyboard('{Escape}')
      await answer('', [first])
      await user.keyboard('{ArrowDown}')
      expect(screen.queryByRole('option')).not.toBeInTheDocument()
      await user.keyboard('{Enter}')
      expect(onChange).not.toHaveBeenCalled()
      await waitFor(() => expect(onSearch).toHaveBeenCalledTimes(2))
      await answer('', [second])
      expect(screen.getByRole('option')).toHaveTextContent(second.label)
    })
  })

  it('erro do campo: aria-invalid + mensagem ligada por aria-describedby', () => {
    renderWithTheme(<Harness error="Escolha uma categoria." required />)

    const input = screen.getByRole('combobox', { name: /Categoria/ })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Escolha uma categoria.')
    expect(screen.getByRole('alert')).toHaveTextContent('Escolha uma categoria.')
  })

  it('hint joins the error in aria-describedby', () => {
    renderWithTheme(<Harness hint="Comece pelo nome." error="Escolha uma categoria." />)

    expect(screen.getByRole('combobox', { name: 'Categoria' })).toHaveAccessibleDescription(
      'Comece pelo nome. Escolha uma categoria.',
    )
  })

  it('search icon leads instead of the chevron; clear shows on typed text and wipes it', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness icon={<i data-testid="search-icon" />} onChange={onChange} />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    expect(screen.getByTestId('search-icon').parentElement).toHaveAttribute('aria-hidden', 'true')
    expect(input.parentElement?.querySelector('svg')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Limpar seleção' })).toBeNull()

    await user.type(input, 'Cam')
    await user.click(screen.getByRole('button', { name: 'Limpar seleção' }))
    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith([])
    expect(screen.getAllByRole('option')).toHaveLength(OPTIONS.length)
  })

  it.each(['light', 'dark'] as const)(
    'sem violações de acessibilidade, aberto, no tema %s',
    async (theme) => {
      const user = userEvent.setup()
      renderWithTheme(<Harness multiple initial={['cam']} />, { theme })
      await user.click(screen.getByRole('combobox', { name: 'Categoria' }))
      expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
    },
  )
})

describe('Combobox.Field inline', () => {
  it('sem `appearance` renderiza igual ao `boxed` explícito', () => {
    const { container, rerender } = renderWithTheme(<Harness />)
    const boxed = container.innerHTML
    rerender(<Harness appearance="boxed" orientation="vertical" />)
    expect(container.innerHTML).toBe(boxed)
  })

  it('inline: sem borda nem fundo em repouso, fundo no hover; horizontal mantém o rótulo', () => {
    renderWithTheme(<Harness appearance="inline" orientation="horizontal" />)

    const input = screen.getByRole('combobox', { name: 'Categoria' })
    expect(screen.getByLabelText('Categoria')).toBe(input)
    const box = input.parentElement
    expect(box).toHaveClass('border-transparent', 'bg-transparent', 'hover:bg-surface-sunken')
    expect(box).not.toHaveClass('border-border', 'bg-surface')
    expect(screen.getByText('Categoria').parentElement).toHaveClass('grid')
  })

  it('inline desabilitado é texto: sem hover e sem chevron', () => {
    renderWithTheme(<Harness appearance="inline" disabled />)
    const input = screen.getByRole('combobox', { name: 'Categoria' })
    expect(input.parentElement).toHaveClass('cursor-default', 'opacity-100', 'hover:bg-transparent')
    expect(input.parentElement?.lastElementChild).toHaveClass('hidden')
  })
})

describe('Combobox trigger="select"', () => {
  const SELECT_LABELS: ComboboxProps['labels'] = { ...LABELS, search: 'Buscar categoria' }

  it('is a closed trigger; a click opens the panel with focus in the search, which filters without accents', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Harness trigger="select" labels={SELECT_LABELS} />)

    const trigger = screen.getByRole('button', { name: 'Categoria Busque a categoria' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Busque a categoria')).toHaveClass('text-content-subtle')
    expect(screen.queryByRole('combobox')).toBeNull()

    await user.click(trigger)
    const search = screen.getByRole('combobox', { name: 'Buscar categoria' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(search).toHaveFocus()
    expect(search).toHaveAttribute('placeholder', 'Buscar categoria')
    expect(search).toHaveAttribute('aria-controls', screen.getByRole('listbox').id)
    expect(screen.getAllByRole('option')).toHaveLength(3)

    await user.type(search, 'eletrica')
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'ElétricaServiços > Casa > Elétrica',
    ])
  })

  it('multiple: toggling keeps the panel open and the query, with no chips; the trigger lists the names', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness trigger="select" multiple onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: /^Categoria/ }))
    const search = screen.getByRole('combobox', { name: 'Busque a categoria' })
    await user.type(search, 'vest')
    await user.click(screen.getByRole('option', { name: /^Vestuário/ }))
    expect(onChange).toHaveBeenLastCalledWith(['vest'])
    expect(search).toHaveValue('vest')
    expect(search).toHaveFocus()
    expect(screen.getByRole('option', { name: /^Vestuário/ })).toHaveAttribute('aria-selected', 'true')

    await user.clear(search)
    await user.type(search, 'ele')
    await user.keyboard('{Enter}')
    expect(onChange).toHaveBeenLastCalledWith(['vest', 'ele'])
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true')
    expect(screen.queryByRole('button', { name: 'Remover Vestuário' })).toBeNull()

    await user.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}')
    expect(search).toHaveValue('')
    expect(onChange).toHaveBeenLastCalledWith(['vest', 'ele'])
    expect(screen.getByRole('button', { name: 'Categoria Vestuário, Elétrica' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('clear empties the selection and leaves the focus on the trigger', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness trigger="select" multiple initial={['vest', 'cam']} onChange={onChange} />)

    const trigger = screen.getByRole('button', { name: 'Categoria Vestuário, Camisetas' })
    await user.click(screen.getByRole('button', { name: 'Limpar seleção' }))
    expect(onChange).toHaveBeenLastCalledWith([])
    expect(trigger).toHaveAccessibleName('Categoria Busque a categoria')
    expect(trigger).toHaveFocus()
    expect(screen.queryByRole('button', { name: 'Limpar seleção' })).toBeNull()
  })

  it('Escape and click outside close and return the focus to the trigger; a single pick closes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    renderWithTheme(<Harness trigger="select" onChange={onChange} />)

    const trigger = screen.getByRole('button', { name: /^Categoria/ })
    await user.click(trigger)
    await user.keyboard('{Escape}')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(trigger).toHaveFocus()

    await user.click(trigger)
    await user.click(document.body)
    expect(screen.queryByRole('listbox')).toBeNull()

    trigger.focus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('combobox')).toHaveFocus()
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}')
    expect(onChange).toHaveBeenLastCalledWith(['cam'])
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveTextContent('Camisetas')
  })

  it('without `trigger` the field is the input, with the same markup as trigger="input"', () => {
    const { container, rerender } = renderWithTheme(<Harness />)
    const input = container.innerHTML
    rerender(<Harness trigger="input" />)
    expect(container.innerHTML).toBe(input)
    expect(screen.getByRole('combobox', { name: 'Categoria' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Categoria/ })).toBeNull()
  })

  it.each(['light', 'dark'] as const)(
    'has no accessibility violations, open, in the %s theme',
    async (theme) => {
      const user = userEvent.setup()
      renderWithTheme(<Harness trigger="select" multiple initial={['cam']} labels={SELECT_LABELS} />, {
        theme,
      })
      await user.click(screen.getByRole('button', { name: /^Categoria/ }))
      expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
    },
  )
})

describe('Combobox.List footer', () => {
  it('is a muted line after the options, outside the listbox: arrows skip it; gone with the options', async () => {
    const user = userEvent.setup()
    renderWithTheme(
      <Combobox.Root label="Categoria" options={OPTIONS} labels={LABELS} value={[]} onChange={vi.fn()}>
        <Combobox.Label />
        <Combobox.Input />
        <Combobox.List footer="Mostrando 3 de 9." />
      </Combobox.Root>,
    )
    const input = screen.getByRole('combobox', { name: 'Categoria' })
    await user.click(input)

    const footer = screen.getByText('Mostrando 3 de 9.')
    expect(screen.getByRole('listbox')).not.toContainElement(footer)
    expect(screen.getAllByRole('option')).toHaveLength(3)
    await user.keyboard('{ArrowUp}')
    expect(document.getElementById(input.getAttribute('aria-activedescendant') ?? '')).toHaveTextContent(
      'Elétrica',
    )

    await user.type(input, 'zzz')
    expect(screen.getByRole('status')).toHaveTextContent('Nada encontrado.')
    expect(screen.queryByText('Mostrando 3 de 9.')).not.toBeInTheDocument()
  })
})
