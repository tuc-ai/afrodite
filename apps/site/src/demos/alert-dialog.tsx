'use client'

import { AlertDialog, Button } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button.Root palette="danger" appearance="outline" onClick={() => setOpen(true)}>
        Excluir quadro
      </Button.Root>
      <AlertDialog.Dialog
        open={open}
        onOpenChange={setOpen}
        tone="danger"
        title="Excluir o quadro Visitas?"
        description="Os 42 itens vão junto e não dá para desfazer."
        cancelLabel="Manter quadro"
        confirmLabel="Excluir quadro"
        closeLabel="Fechar"
        onConfirm={() => setOpen(false)}
      />
    </>
  )
}
