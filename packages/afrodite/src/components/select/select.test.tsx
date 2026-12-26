import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FC, useState } from 'react'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { Select } from './index.tsx'

const OPTIONS = [
  { value: 'MEMBERS', label: 'Membros' },
  { value: 'PLANS', label: 'Planos' },
  { value: 'LABELS', label: 'Labels' },
  { value: 'DOCUMENTS', label: 'Documentos' },
]

const Controlled: FC<{ initial?: string; onValue?: (value: string) => void }> = ({
  initial = 'PLANS',
  onValue,
}) => {
  const [value, setValue] = useState(initial)

  return (
    <>
      <label htmlFor="kind">Contexto</label>
      <Select.Root
        id="kind"
        density="compact"
        value={value}
        onChange={(event) => {
          setValue(event.target.value)
          onValue?.(event.target.value)
        }}
        options={OPTIONS}
      >
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Listbox />
      </Select.Root>
    </>
  )
}

type Values = { kind: string }

const Registered: FC<{ onSubmit: (values: Values) => void; defaultKind?: string }> = ({
  onSubmit,
  defaultKind = 'MEMBERS',
}) => {
  const form = useForm<Values>({ defaultValues: { kind: defaultKind } })

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <label htmlFor="kind">Contexto</label>
      <Select.Root id="kind" placeholder="Escolha o contexto" options={OPTIONS} {...form.register('kind')}>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Listbox />
      </Select.Root>
      <button type="button" onClick={() => form.setValue('kind', 'DOCUMENTS')}>
        Forçar documentos
      </button>
      <button type="submit">Salvar</button>
    </form>
  )
}

describe('Select', () => {
  it('abre o menu do design system, marca a opção atual e troca pelo clique', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    render(<Controlled onValue={onValue} />)

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toHaveTextContent('Planos')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    const listbox = screen.getByRole('listbox', { name: 'Contexto' })
    expect(listbox).toHaveClass('overlay')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('option', { name: 'Planos' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('option', { name: 'Membros' })).toHaveAttribute('aria-selected', 'false')

    await user.click(screen.getByRole('option', { name: 'Labels' }))

    expect(onValue).toHaveBeenCalledWith('LABELS')
    expect(trigger).toHaveTextContent('Labels')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('escolher a opção que já está marcada não dispara troca', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    render(<Controlled onValue={onValue} />)

    await user.click(screen.getByRole('combobox', { name: 'Contexto' }))
    await user.click(screen.getByRole('option', { name: 'Planos' }))

    expect(onValue).not.toHaveBeenCalled()
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('funciona inteiro pelo teclado, com a opção ativa em aria-activedescendant', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    render(<Controlled onValue={onValue} />)

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    trigger.focus()

    await user.keyboard('{ArrowDown}')
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Planos' }).id,
    )

    await user.keyboard('{ArrowDown}')
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Labels' }).id,
    )

    await user.keyboard('{End}{ArrowDown}')
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Documentos' }).id,
    )

    await user.keyboard('{Enter}')
    expect(onValue).toHaveBeenLastCalledWith('DOCUMENTS')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    await user.keyboard('m')
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Membros' }).id,
    )
    // A space right after typing is still search ("rio claro"); Enter chooses.
    await user.keyboard('{Enter}')
    expect(onValue).toHaveBeenLastCalledWith('MEMBERS')
  })

  it('Escape fecha só o menu — não propaga para o drawer em volta', async () => {
    const user = userEvent.setup()
    const onDocumentEscape = vi.fn()
    const listener = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDocumentEscape()
    }
    document.addEventListener('keydown', listener)
    render(<Controlled />)

    await user.click(screen.getByRole('combobox', { name: 'Contexto' }))
    await user.keyboard('{Escape}')

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(onDocumentEscape).not.toHaveBeenCalled()

    // Once closed, Escape belongs to whatever is around it again.
    await user.keyboard('{Escape}')
    expect(onDocumentEscape).toHaveBeenCalledTimes(1)
    document.removeEventListener('keydown', listener)
  })

  it('clicar fora fecha sem trocar', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    render(<Controlled onValue={onValue} />)

    await user.click(screen.getByRole('combobox', { name: 'Contexto' }))
    await user.click(document.body)

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(onValue).not.toHaveBeenCalled()
  })

  it('aceita `{...register()}`: default, troca, `setValue` e envio', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Registered onSubmit={onSubmit} />)

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toHaveTextContent('Membros')

    await user.click(trigger)
    await user.click(screen.getByRole('option', { name: 'Planos' }))
    expect(trigger).toHaveTextContent('Planos')

    await user.click(screen.getByRole('button', { name: 'Salvar' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit.mock.calls[0]?.[0]).toEqual({ kind: 'PLANS' })

    // `setValue` writes the native with no event — the trigger has to follow.
    await user.click(screen.getByRole('button', { name: 'Forçar documentos' }))
    expect(trigger).toHaveTextContent('Documentos')

    await user.click(screen.getByRole('button', { name: 'Salvar' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(2))
    expect(onSubmit.mock.calls[1]?.[0]).toEqual({ kind: 'DOCUMENTS' })
  })

  it('mostra o placeholder enquanto não há escolha', () => {
    render(<Registered onSubmit={vi.fn()} defaultKind="" />)

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toHaveTextContent('Escolha o contexto')
    expect(trigger.firstElementChild).toHaveClass('text-content-subtle')
  })

  it('desabilitado não abre', async () => {
    const user = userEvent.setup()
    render(
      <>
        <label htmlFor="off">Contexto</label>
        <Select.Root id="off" disabled defaultValue="PLANS" options={OPTIONS}>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Listbox />
        </Select.Root>
      </>,
    )

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toBeDisabled()
    await user.click(trigger)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it.each(['light', 'dark'] as const)('não tem violação de acessibilidade no tema %s', async (theme) => {
    const user = userEvent.setup()
    const { container } = render(
      <div className={theme === 'dark' ? 'dark' : undefined}>
        <Controlled />
      </div>,
    )

    expect(await axe(container)).toHaveNoViolations()

    await user.click(screen.getByRole('combobox', { name: 'Contexto' }))
    expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
  })

  it('opção desabilitada aparece anunciada, não é escolhida e o teclado pula', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const options = OPTIONS.map((option) =>
      option.value === 'LABELS' ? { ...option, disabled: true } : option,
    )
    const { container } = render(
      <>
        <label htmlFor="dis">Contexto</label>
        <Select.Root id="dis" defaultValue="PLANS" options={options} onChange={onChange}>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Listbox />
        </Select.Root>
      </>,
    )

    expect(container.querySelector('option[value="LABELS"]')).toBeDisabled()
    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    await user.click(trigger)
    const labels = screen.getByRole('option', { name: 'Labels' })
    expect(labels).toHaveAttribute('aria-disabled', 'true')

    await user.click(labels)
    expect(onChange).not.toHaveBeenCalled()
    expect(trigger).toHaveTextContent('Planos')

    await user.keyboard('{ArrowDown}')
    expect(trigger).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Documentos' }).id,
    )
  })
})

describe('Select.Field inline', () => {
  const field = (props: Partial<Parameters<typeof Select.Field>[0]> = {}) => (
    <Select.Field label="Contexto" value="PLANS" onChange={() => {}} options={OPTIONS} {...props} />
  )

  it('sem `appearance` renderiza igual ao `boxed` explícito', () => {
    const { container, rerender } = render(field())
    const boxed = container.innerHTML
    rerender(field({ appearance: 'boxed', orientation: 'vertical' }))
    expect(container.innerHTML).toBe(boxed)
  })

  it('inline: sem borda nem fundo em repouso, fundo no hover; horizontal mantém o rótulo', () => {
    render(field({ appearance: 'inline', orientation: 'horizontal' }))

    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(screen.getByLabelText('Contexto')).toBe(trigger)
    expect(trigger).toHaveClass('border-transparent', 'bg-transparent', 'enabled:hover:bg-surface-sunken')
    expect(trigger).not.toHaveClass('border-border', 'bg-surface')
    expect(screen.getByText('Contexto').parentElement).toHaveClass('grid')
  })

  it('inline com erro mantém a borda de perigo', () => {
    render(field({ appearance: 'inline', error: 'Obrigatório' }))
    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toHaveClass('border-danger')
    expect(trigger).not.toHaveClass('border-transparent')
  })

  it('inline desabilitado é texto: sem hover e sem chevron', () => {
    render(field({ appearance: 'inline', disabled: true }))
    const trigger = screen.getByRole('combobox', { name: 'Contexto' })
    expect(trigger).toHaveClass('disabled:cursor-default', 'disabled:bg-transparent', 'disabled:opacity-100')
    expect(trigger.querySelector('svg')).toHaveClass('group-disabled/trigger:hidden', 'opacity-0')
  })
})
