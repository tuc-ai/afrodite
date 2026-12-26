'use client'

import { Button, FormDialog, TextField, toast } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button.Root onClick={() => setOpen(true)}>Convidar pessoa</Button.Root>
      <FormDialog.Dialog
        open={open}
        onOpenChange={setOpen}
        title="Convidar pessoa"
        description="Ela recebe um link que vale por 48 horas."
        closeLabel="Fechar"
        onSubmit={(event) => {
          event.preventDefault()
          setOpen(false)
          toast({ tone: 'success', message: 'Convite enviado' })
        }}
        footer={<Button.Root type="submit">Enviar convite</Button.Root>}
      >
        <TextField.Field label="E-mail" type="email" name="email" placeholder="nome@empresa.com" required />
      </FormDialog.Dialog>
    </>
  )
}
