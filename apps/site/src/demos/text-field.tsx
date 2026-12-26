'use client'

import { TextField } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [email, setEmail] = useState('marina@')
  const invalid = !/^\S+@\S+\.\S+$/.test(email)
  return (
    <div className="grid w-full max-w-sm gap-5">
      <TextField.Field label="Nome completo" placeholder="Como está no documento" required />
      <TextField.Field
        label="E-mail"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.currentTarget.value)}
        hint="Usamos só para avisar sobre o convite."
        error={invalid ? 'Falta o domínio. Exemplo: marina@empresa.com' : undefined}
      />
    </div>
  )
}
