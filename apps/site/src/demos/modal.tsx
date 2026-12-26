'use client'

import { Button, Modal } from 'afrodite'
import { X } from 'afrodite/icons'

export default function Demo() {
  return (
    <Modal.Dialog.Root>
      <Modal.Dialog.Trigger asChild>
        <Button.Root appearance="outline">Ver regras da campanha</Button.Root>
      </Modal.Dialog.Trigger>
      <Modal.Dialog.Portal>
        <Modal.Dialog.Overlay />
        <Modal.Dialog.Content>
          <Modal.Dialog.Header>
            <Modal.Dialog.Title>Regras da campanha</Modal.Dialog.Title>
            <Modal.Dialog.Close aria-label="Fechar">
              <X className="size-5" />
            </Modal.Dialog.Close>
          </Modal.Dialog.Header>
          <Modal.Dialog.Body>
            <Modal.Dialog.Description>
              Vale uma vez por pessoa, até 30 de junho. O crédito cai em até dois dias úteis.
            </Modal.Dialog.Description>
          </Modal.Dialog.Body>
          <Modal.Dialog.Footer>
            <Modal.Dialog.Primitive.Close asChild>
              <Button.Root>Entendi</Button.Root>
            </Modal.Dialog.Primitive.Close>
          </Modal.Dialog.Footer>
        </Modal.Dialog.Content>
      </Modal.Dialog.Portal>
    </Modal.Dialog.Root>
  )
}
