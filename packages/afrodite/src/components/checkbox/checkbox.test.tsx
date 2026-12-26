import { render, screen } from '@testing-library/react'
import type { FC } from 'react'
import { describe, expect, it } from 'vitest'
import type { CheckboxRootProps } from './atoms/root/root.tsx'
import { Checkbox } from './index.tsx'

const Box: FC<Pick<CheckboxRootProps, 'appearance' | 'disabled'>> = ({ appearance, disabled }) => (
  <Checkbox.Root appearance={appearance} disabled={disabled}>
    <Checkbox.Indicator defaultChecked disabled={Boolean(disabled)} />
    <Checkbox.Content>
      <Checkbox.Label>Bloqueado</Checkbox.Label>
    </Checkbox.Content>
  </Checkbox.Root>
)

describe('Checkbox inline', () => {
  it('sem `appearance` renderiza igual ao `boxed` explícito', () => {
    const { container, rerender } = render(<Box />)
    const boxed = container.innerHTML
    rerender(<Box appearance="boxed" />)
    expect(container.innerHTML).toBe(boxed)
  })

  it('inline: sem moldura nem fundo em repouso (nem marcado), hover e foco do DS, nome acessível intacto', () => {
    render(<Box appearance="inline" />)

    const checkbox = screen.getByRole('checkbox', { name: 'Bloqueado' })
    const root = checkbox.closest('label')
    expect(root).toHaveClass(
      'border-transparent',
      'bg-transparent',
      'hover:bg-surface-sunken',
      'has-[:checked]:bg-transparent',
    )
    expect(root?.className).not.toContain('outline-focus')
    expect(root).not.toHaveClass(
      'border-border',
      'bg-surface',
      'hover:bg-surface-hover',
      'has-[:checked]:bg-surface-raised',
    )
  })

  it('inline desabilitado vira texto: sem hover nem opacidade reduzida', () => {
    render(<Box appearance="inline" disabled />)

    const checkbox = screen.getByRole('checkbox', { name: 'Bloqueado' })
    expect(checkbox).toBeDisabled()
    expect(checkbox.closest('label')).toHaveClass('cursor-default', 'opacity-100', 'hover:bg-transparent')
    expect(checkbox.closest('label')).not.toHaveClass('opacity-60', 'cursor-not-allowed')
  })
})
