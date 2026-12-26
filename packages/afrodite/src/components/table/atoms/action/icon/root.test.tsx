import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import * as Dialog from '../../../../../dialog.tsx'
import { Pencil, Trash2 } from '../../../../icon/index.tsx'
import { TableActionIcon } from './root.tsx'

describe('TableActionIcon', () => {
  it('é só o ícone: o rótulo é nome acessível, nunca texto visível', () => {
    render(
      <TableActionIcon label="Editar Beto">
        <Pencil aria-hidden="true" />
      </TableActionIcon>,
    )

    const button = screen.getByRole('button', { name: 'Editar Beto' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveTextContent('')
  })

  it('mostra o tooltip ao passar no ícone', async () => {
    const user = userEvent.setup()
    render(
      <TableActionIcon label="Editar Beto">
        <Pencil aria-hidden="true" />
      </TableActionIcon>,
    )

    await user.hover(screen.getByRole('button', { name: 'Editar Beto' }))

    expect(screen.getByRole('tooltip')).toHaveTextContent('Editar Beto')
  })

  it('no tom de perigo segue um botão: clique, desabilitado e ref chegam ao <button>', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    const { rerender } = render(
      <TableActionIcon ref={ref} tone="danger" label="Remover Beto" onClick={onClick}>
        <Trash2 aria-hidden="true" />
      </TableActionIcon>,
    )

    const button = screen.getByRole('button', { name: 'Remover Beto' })
    expect(ref.current).toBe(button)
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)

    rerender(
      <TableActionIcon ref={ref} tone="danger" label="Remover Beto" onClick={onClick} disabled>
        <Trash2 aria-hidden="true" />
      </TableActionIcon>,
    )
    expect(screen.getByRole('button', { name: 'Remover Beto' })).toBeDisabled()
  })

  it('serve de gatilho asChild de um diálogo: abre o diálogo e o foco volta para ele', async () => {
    const user = userEvent.setup()
    render(
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <TableActionIcon tone="danger" label="Remover Beto">
            <Trash2 aria-hidden="true" />
          </TableActionIcon>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Content>
            <Dialog.Title>Remover Beto?</Dialog.Title>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    )

    const trigger = screen.getByRole('button', { name: 'Remover Beto' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')

    await user.click(trigger)
    expect(await screen.findByRole('dialog', { name: 'Remover Beto?' })).toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(trigger).toHaveFocus()
  })
})
