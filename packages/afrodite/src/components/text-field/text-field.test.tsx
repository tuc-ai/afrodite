import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './index.tsx'

describe('TextField inline', () => {
  it('sem `appearance`/`orientation` renderiza igual ao `boxed`/`vertical` explícito', () => {
    const { container, rerender } = render(<TextField.Field label="Placa" defaultValue="ABC1D23" />)
    const boxed = container.innerHTML
    rerender(
      <TextField.Field label="Placa" defaultValue="ABC1D23" appearance="boxed" orientation="vertical" />,
    )
    expect(container.innerHTML).toBe(boxed)
  })

  it('inline horizontal: sem moldura nem fundo em repouso, hover do DS, sem anel de foco, rótulo continua associado', () => {
    render(
      <TextField.Field label="Placa" defaultValue="ABC1D23" appearance="inline" orientation="horizontal" />,
    )

    const input = screen.getByLabelText('Placa')
    expect(input).toHaveClass('border-transparent', 'bg-transparent', 'not-read-only:hover:bg-surface-sunken')
    expect(input.className).not.toContain('outline-focus')
    expect(input).not.toHaveClass('border-border', 'bg-surface', 'h-11')
    expect(screen.getByText('Placa').closest('.grid')).toContainElement(input)
  })

  it('inline com erro mantém o contorno de perigo; desabilitado vira texto', () => {
    const { rerender } = render(
      <TextField.Field label="Placa" defaultValue="" appearance="inline" error="Obrigatório" />,
    )
    const input = screen.getByLabelText('Placa')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveClass('aria-[invalid=true]:border-danger')
    expect(screen.getByText('Obrigatório')).toBeInTheDocument()

    rerender(<TextField.Field label="Placa" defaultValue="" appearance="inline" disabled />)
    expect(screen.getByLabelText('Placa')).toHaveClass('disabled:cursor-default', 'disabled:opacity-100')
    expect(screen.getByLabelText('Placa')).not.toHaveClass('disabled:opacity-50')
  })

  it('TextArea inline: sem moldura em repouso, borda de perigo quando inválido', () => {
    const { container, rerender } = render(
      <TextField.TextArea aria-label="Obs" value="a" onChange={vi.fn()} appearance="inline" />,
    )
    const box = () => container.firstElementChild
    expect(box()).toHaveClass(
      'border-transparent',
      'bg-transparent',
      'not-has-[textarea:read-only]:hover:bg-surface-sunken',
    )
    expect(box()).not.toHaveClass('border-border', 'bg-surface')

    rerender(<TextField.TextArea aria-label="Obs" value="a" onChange={vi.fn()} appearance="inline" invalid />)
    expect(box()).toHaveClass('border-danger')
    expect(box()).not.toHaveClass('border-transparent')
  })
})
