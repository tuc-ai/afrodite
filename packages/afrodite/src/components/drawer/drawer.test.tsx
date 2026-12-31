import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'
import { Drawer } from './index.tsx'

const Page = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir
      </button>
      <Drawer.Root open={open} onClose={() => setOpen(false)} data-testid="drawer">
        <Drawer.Panel>
          <Drawer.Title>Pedido 1.042</Drawer.Title>
          <Drawer.Close label="Fechar" />
        </Drawer.Panel>
      </Drawer.Root>
    </>
  )
}

it('is a named dialog with the focus while open, and out of reach while closed', async () => {
  const user = userEvent.setup()
  render(<Page />)
  const opener = screen.getByRole('button', { name: 'Abrir' })
  // jsdom does not apply `inert` to the Tab key, so the attribute is what stands for the tab order.
  expect(screen.getByTestId('drawer')).toHaveAttribute('inert')
  expect(screen.queryByRole('dialog')).toBeNull()

  await user.click(opener)
  expect(screen.getByTestId('drawer')).not.toHaveAttribute('inert')
  expect(screen.getByRole('dialog', { name: 'Pedido 1.042' })).toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'Fechar' }))
  expect(screen.getByTestId('drawer')).toHaveAttribute('inert')
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(opener).toHaveFocus()
})
