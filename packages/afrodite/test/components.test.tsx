import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { AlertDialog, Button, Modal, Pagination, Popover, Switch, Tabs, Toast, toast } from '../src/index.ts'

describe('Modal', () => {
  const Example = ({ locked = false }) => (
    <Modal.Dialog.Root onOpenChange={() => {}}>
      <Modal.Dialog.Trigger>Abrir</Modal.Dialog.Trigger>
      <Modal.Dialog.Portal>
        <Modal.Dialog.Overlay data-testid="overlay" />
        <Modal.Dialog.Content>
          <Modal.Dialog.Title>Convidar pessoa</Modal.Dialog.Title>
          <Modal.Dialog.Description>Ela recebe um e-mail.</Modal.Dialog.Description>
          <Modal.Dialog.Close aria-label="Fechar" disabled={locked} />
        </Modal.Dialog.Content>
      </Modal.Dialog.Portal>
    </Modal.Dialog.Root>
  )

  it('is named and described, closes with Escape and gives the focus back', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Abrir' }))

    const dialog = screen.getByRole('dialog', { name: 'Convidar pessoa' })
    expect(dialog).toHaveAccessibleDescription('Ela recebe um e-mail.')
    expect(await axe(dialog)).toHaveNoViolations()

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(screen.getByRole('button', { name: 'Abrir' })).toHaveFocus()
  })

  it('closes on a click outside', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Abrir' }))
    await user.click(screen.getByTestId('overlay'))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })
})

describe('AlertDialog', () => {
  it('does not close while the action is pending', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <AlertDialog.Dialog
        open
        pending
        onOpenChange={onOpenChange}
        title="Remover?"
        description="Não dá para desfazer."
        cancelLabel="Cancelar"
        confirmLabel="Remover"
        closeLabel="Fechar"
        onConfirm={() => {}}
      />,
    )
    await user.keyboard('{Escape}')
    expect(onOpenChange).not.toHaveBeenCalled()
  })
})

describe('Popover', () => {
  it('closes with Escape without closing the modal around it', async () => {
    const user = userEvent.setup()
    const Example = () => {
      const [open, setOpen] = useState(false)
      const [anchor, setAnchor] = useState<HTMLElement | null>(null)
      return (
        <Modal.Dialog.Root defaultOpen>
          <Modal.Dialog.Portal>
            <Modal.Dialog.Content>
              <Modal.Dialog.Title>Filtros</Modal.Dialog.Title>
              <button type="button" ref={setAnchor} onClick={() => setOpen(true)}>
                Período
              </button>
              <Popover.Anchored
                open={open}
                anchorRef={{ current: anchor }}
                onDismiss={() => setOpen(false)}
                label="Escolher período"
              >
                <button type="button">Hoje</button>
              </Popover.Anchored>
            </Modal.Dialog.Content>
          </Modal.Dialog.Portal>
        </Modal.Dialog.Root>
      )
    }
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Período' }))
    await user.click(screen.getByRole('button', { name: 'Hoje' }))
    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog', { name: 'Escolher período' })).toBeNull()
    expect(screen.getByRole('dialog', { name: 'Filtros' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Período' })).toHaveFocus()
  })
})

describe('Tabs', () => {
  it('has one Tab stop and moves with the arrows', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Tabs.Root defaultValue="data">
        <Tabs.List label="Seções">
          <Tabs.Tab value="data">Dados</Tabs.Tab>
          <Tabs.Tab value="files">Arquivos</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="data">Um</Tabs.Panel>
        <Tabs.Panel value="files">Dois</Tabs.Panel>
      </Tabs.Root>,
    )
    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Arquivos' })).toHaveFocus()
    expect(screen.getByRole('tabpanel', { name: 'Arquivos' })).toHaveTextContent('Dois')
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('aria-selected', 'true')
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Pagination', () => {
  it('reports the page and stops at the ends', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    render(
      <Pagination.Root
        page={1}
        total={9}
        onPageChange={onPageChange}
        labels={{ navigation: 'Páginas', previous: 'Anterior', next: 'Próxima', page: 'Página {page}' }}
      />,
    )
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Página 9' }))
    await user.click(screen.getByRole('button', { name: 'Página 1' }))
    expect(onPageChange.mock.calls).toEqual([[9]])
  })
})

describe('Switch', () => {
  it('is a native switch', async () => {
    const user = userEvent.setup()
    render(<Switch.Root description="Uma vez por dia">Receber resumo</Switch.Root>)
    const control = screen.getByRole('switch', { name: /Receber resumo/ })
    await user.click(control)
    expect(control).toBeChecked()
  })
})

describe('toast()', () => {
  it('shows, runs the action and leaves', async () => {
    const user = userEvent.setup()
    const undo = vi.fn()
    render(<Toast.Region label="Notificações" closeLabel="Fechar" />)
    act(() => {
      toast({ tone: 'success', message: 'Convite enviado', action: { label: 'Desfazer', onClick: undo } })
    })
    expect(screen.getByRole('status')).toHaveTextContent('Convite enviado')
    await user.click(screen.getByRole('button', { name: 'Desfazer' }))
    expect(undo).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('status')).toBeNull())
  })
})

describe('Button', () => {
  it('becomes the child with asChild', () => {
    render(
      <Button.Root asChild>
        <a href="/planos">Ver planos</a>
      </Button.Root>,
    )
    expect(screen.getByRole('link', { name: 'Ver planos' })).toHaveAttribute('data-tag', 'button:root')
  })
})
