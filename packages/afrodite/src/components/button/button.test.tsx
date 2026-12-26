import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from './index.tsx'

describe('Button.Root aria-disabled', () => {
  it('keeps the consumer aria-disabled on a plain button', () => {
    render(<Button.Root aria-disabled="true">Salvar</Button.Root>)

    expect(screen.getByRole('button', { name: 'Salvar' })).toHaveAttribute('aria-disabled', 'true')
  })

  it('announces a disabled asChild link with aria-disabled', () => {
    render(
      <Button.Root asChild disabled>
        <a href="/x">Abrir</a>
      </Button.Root>,
    )

    expect(screen.getByRole('link', { name: 'Abrir' })).toHaveAttribute('aria-disabled', 'true')
  })
})
