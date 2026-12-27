import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { plus } from '../src/icons/glyphs/plus.ts'
import {
  AfroditeProvider,
  Avatar,
  Button,
  Chip,
  createTheme,
  hera,
  Icon,
  mar,
  TextField,
} from '../src/native/index.ts'

describe('native', () => {
  it('carries the colors of the preset in hex', () => {
    expect(createTheme(mar, 'light').colors.accent).toBe('#0F766E')
    expect(createTheme(hera, 'dark').colors.accent).toBe('#46C65A')
    expect(createTheme(hera, 'dark').space).toBe(createTheme(mar, 'light').space)
  })

  it('draws the core with roles and names', () => {
    const onPress = vi.fn()
    render(
      <AfroditeProvider preset={mar} mode="light">
        <Avatar.Root name="Ana Souza" />
        <Chip.Root variant="success">Ativo</Chip.Root>
        <TextField.Field label="E-mail" error="Falta o @" />
        <Button.Root onPress={onPress}>
          <Icon data={plus} />
          <Button.Text>Convidar</Button.Text>
        </Button.Root>
        <Button.Root onPress={onPress} state="loading">
          <Button.Text>Salvar</Button.Text>
        </Button.Root>
      </AfroditeProvider>,
    )
    expect(screen.getByRole('img', { name: 'Ana Souza' })).toHaveTextContent('AS')
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Falta o @')
    fireEvent.click(screen.getByRole('button', { name: 'Convidar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }))
    expect(onPress).toHaveBeenCalledOnce()
  })
})
