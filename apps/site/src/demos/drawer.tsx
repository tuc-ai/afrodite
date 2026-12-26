'use client'

import { Button, Drawer } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button.Root appearance="outline" onClick={() => setOpen(true)}>
        Abrir pedido
      </Button.Root>
      <Drawer.Root open={open} onClose={() => setOpen(false)}>
        <Drawer.Scrim />
        <Drawer.Panel>
          <Drawer.Header>
            <Drawer.Heading>
              <Drawer.TitleRow>
                <Drawer.Title>Pedido 1.042</Drawer.Title>
              </Drawer.TitleRow>
              <Drawer.Subtitle>Aberto na terça por Marina Duarte</Drawer.Subtitle>
            </Drawer.Heading>
            <Drawer.Close label="Fechar" />
          </Drawer.Header>
          <Drawer.Body>
            <p className="text-sm">Troca de endereço. Falta só o comprovante.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button.Root onClick={() => setOpen(false)}>Concluir</Button.Root>
          </Drawer.Footer>
        </Drawer.Panel>
      </Drawer.Root>
    </>
  )
}
