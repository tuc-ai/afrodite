'use client'

import { MoneyField } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('1250.90')
  return (
    <div className="w-full max-w-xs">
      <MoneyField.Field
        label="Valor da mensalidade"
        currency="BRL"
        locale="pt-BR"
        value={value}
        onValueChange={setValue}
        hint={`Vai para a API como ${value || 'vazio'}`}
      />
    </div>
  )
}
