import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { renderWithTheme } from '../../../../../test/render-with-theme.tsx'
import { MoneyField } from '../../index.tsx'

const Harness = ({ initial = '', onValue }: { initial?: string; onValue?: (value: string) => void }) => {
  const [value, setValue] = useState(initial)
  return (
    <MoneyField.Field
      label="Preço"
      hint="Preço geral da variação"
      currency="BRL"
      locale="pt-BR"
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onValue?.(next)
      }}
    />
  )
}

describe('MoneyField.Field', () => {
  it('mostra o decimal da API formatado na moeda', () => {
    renderWithTheme(<Harness initial="89.90" />)
    expect(
      (screen.getByRole('textbox', { name: 'Preço' }) as HTMLInputElement).value.replace(/\s/g, ' '),
    ).toBe('R$ 89,90')
  })

  it('digitar entra pela direita e devolve string decimal', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    renderWithTheme(<Harness onValue={onValue} />)

    const input = screen.getByRole('textbox', { name: 'Preço' })
    expect(input).toHaveAttribute('inputmode', 'numeric')
    await user.type(input, '12990')
    expect(onValue).toHaveBeenLastCalledWith('129.90')
    await user.clear(input)
    expect(onValue).toHaveBeenLastCalledWith('')
  })

  it('erro anunciado: aria-invalid e descrição com ajuda + erro', () => {
    renderWithTheme(
      <MoneyField.Field
        label="Preço"
        hint="Opcional"
        error="Maior que o preço."
        currency="BRL"
        locale="pt-BR"
        value=""
        onValueChange={() => {}}
      />,
    )
    const input = screen.getByRole('textbox', { name: 'Preço' })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Opcional Maior que o preço.')
  })

  it.each(['light', 'dark'] as const)('sem violações de acessibilidade no tema %s', async (theme) => {
    const { container } = renderWithTheme(<Harness initial="1290.00" />, { theme })
    expect(await axe(container)).toHaveNoViolations()
  })
})
