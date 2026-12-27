import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { expect, it, vi } from 'vitest'
import { AlertDialog } from './components/alert-dialog/index.tsx'
import { Drawer } from './components/drawer/index.tsx'
import { IconButton } from './components/icon-button/index.tsx'
import { KpiCard } from './components/kpi-card/index.tsx'
import { Modal } from './components/modal/index.tsx'
import { Toast, toast } from './components/toast/index.tsx'
import { isSameLayer } from './top-layer.tsx'

const confirm = {
  title: 'Remover',
  description: 'Não volta.',
  cancelLabel: 'Cancelar',
  confirmLabel: 'Remover agora',
  closeLabel: 'Fechar',
  onConfirm: () => {},
}

it('keeps a toast usable while a modal is open, without mounting it again', async () => {
  const Page = () => {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Toast.Region label="Notificações" closeLabel="Fechar aviso" />
        <AlertDialog.Dialog {...confirm} open={open} onOpenChange={setOpen} />
      </>
    )
  }
  render(<Page />)
  act(() => void toast({ message: 'Falhou', tone: 'danger' }))

  const message = screen.getByText('Falhou')
  expect(screen.getByRole('dialog')).toContainElement(message)

  fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(screen.getByText('Falhou')).toBe(message)
  expect(message).toBeInTheDocument()
})

it('moves the toast out of a modal that is unmounted while open', () => {
  const Page = ({ modal }: { modal: boolean }) => (
    <>
      <Toast.Region label="Notificações" closeLabel="Fechar aviso" />
      {modal ? <AlertDialog.Dialog {...confirm} open onOpenChange={() => {}} /> : null}
    </>
  )
  const { rerender } = render(<Page modal />)
  act(() => void toast({ message: 'Salvo' }))
  rerender(<Page modal={false} />)

  expect(screen.getByText('Salvo')).toBeInTheDocument()
})

it('closes only the dialog when Escape is pressed over a drawer', () => {
  const closeDrawer = vi.fn()
  const closeDialog = vi.fn()
  render(
    <>
      <Drawer.Root open onClose={closeDrawer}>
        <Drawer.Panel>
          <button type="button">Dentro</button>
        </Drawer.Panel>
      </Drawer.Root>
      <AlertDialog.Dialog {...confirm} open onOpenChange={closeDialog} />
    </>,
  )
  fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })

  expect(closeDialog).toHaveBeenCalledWith(false)
  expect(closeDrawer).not.toHaveBeenCalled()
})

it('tells when the dialog took the focus and when it gave it back', async () => {
  const onOpened = vi.fn()
  const onClosed = vi.fn()
  const dialog = (open: boolean) => (
    <Modal.Dialog.Root open={open} onOpened={onOpened} onClosed={onClosed}>
      <Modal.Dialog.Portal>
        <Modal.Dialog.Title>Filtros</Modal.Dialog.Title>
      </Modal.Dialog.Portal>
    </Modal.Dialog.Root>
  )
  const { rerender } = render(dialog(true))
  expect(onOpened).toHaveBeenCalledOnce()
  expect(onClosed).not.toHaveBeenCalled()

  rerender(dialog(false))
  await waitFor(() => expect(onClosed).toHaveBeenCalledOnce())
})

it('gives the focus to the field that asked for it, without a blur, and back to the opener', async () => {
  const onBlur = vi.fn()
  const Page = () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Abrir
        </button>
        <Modal.Dialog.Root open={open} onOpenChange={setOpen}>
          <Modal.Dialog.Portal>
            <Modal.Dialog.Close aria-label="Fechar" />
            {/* biome-ignore lint/a11y/noAutofocus: it is what the test is about */}
            <input aria-label="Nome" autoFocus onBlur={onBlur} />
          </Modal.Dialog.Portal>
        </Modal.Dialog.Root>
      </>
    )
  }
  render(<Page />)
  const opener = screen.getByRole('button', { name: 'Abrir' })
  opener.focus()
  fireEvent.click(opener)

  expect(screen.getByRole('textbox', { name: 'Nome' })).toHaveFocus()
  expect(onBlur).not.toHaveBeenCalled()

  fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))
  await waitFor(() => expect(opener).toHaveFocus())
})

it('ignores Escape and a click outside when it is not dismissible', () => {
  const onOpenChange = vi.fn()
  render(
    <Modal.Dialog.Root open dismissible={false} onOpenChange={onOpenChange}>
      <Modal.Dialog.Portal>
        <Modal.Dialog.Overlay data-testid="overlay" />
        <Modal.Dialog.Title>Boas-vindas</Modal.Dialog.Title>
        <Modal.Dialog.Close aria-label="Fechar" />
      </Modal.Dialog.Portal>
    </Modal.Dialog.Root>,
  )
  fireEvent.keyDown(document.body, { key: 'Escape' })
  fireEvent.click(screen.getByTestId('overlay'))
  expect(onOpenChange).not.toHaveBeenCalled()

  fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))
  expect(onOpenChange).toHaveBeenCalledWith(false)
})

it('stays open when the browser closes a dialog that is not dismissible', () => {
  render(
    <Modal.Dialog.Root open dismissible={false}>
      <Modal.Dialog.Portal>
        <Modal.Dialog.Title>Boas-vindas</Modal.Dialog.Title>
      </Modal.Dialog.Portal>
    </Modal.Dialog.Root>,
  )
  const dialog = screen.getByRole<HTMLDialogElement>('dialog')
  dialog.close()
  fireEvent(dialog, new Event('close'))

  expect(dialog.open).toBe(true)
})

it('keeps the keyboard in the dialog when the focused button leaves the page', async () => {
  const Steps = () => {
    const [last, setLast] = useState(false)
    return (
      <Modal.Dialog.Root open>
        <Modal.Dialog.Portal>
          <Modal.Dialog.Content data-testid="box">
            <Modal.Dialog.Title>Anexo</Modal.Dialog.Title>
            {last ? null : (
              <button type="button" onClick={() => setLast(true)}>
                Próximo
              </button>
            )}
          </Modal.Dialog.Content>
        </Modal.Dialog.Portal>
      </Modal.Dialog.Root>
    )
  }
  render(<Steps />)
  const next = screen.getByRole('button', { name: 'Próximo' })
  next.focus()
  fireEvent.click(next)

  await waitFor(() => expect(screen.getByTestId('box')).toHaveFocus())
})

it('keeps the place of the scrollbar only when the page has one', () => {
  const page = document.documentElement
  const width = vi.spyOn(page, 'clientWidth', 'get')

  width.mockReturnValue(window.innerWidth)
  const { unmount } = render(<AlertDialog.Dialog {...confirm} open onOpenChange={() => {}} />)
  expect(page).not.toHaveAttribute('data-scrollbar')
  unmount()

  width.mockReturnValue(window.innerWidth - 15)
  render(<AlertDialog.Dialog {...confirm} open onOpenChange={() => {}} />)
  expect(page).toHaveAttribute('data-scrollbar')
  width.mockRestore()
})

it('tells a key pressed in a form from one pressed in a dialog opened over it', () => {
  render(
    <form aria-label="Descrição">
      <input aria-label="Texto" />
      <AlertDialog.Dialog {...confirm} open onOpenChange={() => {}} />
    </form>,
  )
  const form = screen.getByRole('form')

  expect(isSameLayer(screen.getByRole('textbox'), form)).toBe(true)
  expect(isSameLayer(screen.getByRole('button', { name: 'Cancelar' }), form)).toBe(false)
})

it('uses the link of the router when there is one', () => {
  const RouterLink = (props: React.ComponentProps<'a'>) => <a {...props} data-router="" />
  render(
    <>
      <IconButton.Expanding label="Exportar" icon={null} href="/x" linkAs={RouterLink} />
      <KpiCard.Card label="Abertos" value={3} href="/y" linkAs={RouterLink} />
      <KpiCard.Card label="Fechados" value={3} href="/z" />
    </>,
  )
  expect(screen.getByRole('link', { name: 'Exportar' })).toHaveAttribute('data-router')
  expect(screen.getByRole('link', { name: 'Abertos' })).toHaveAttribute('data-router')
  expect(screen.getByRole('link', { name: 'Fechados' })).not.toHaveAttribute('data-router')
})
