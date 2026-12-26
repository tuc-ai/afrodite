'use client'

import { Combobox } from 'afrodite'
import { useState } from 'react'

const cities = [
  { value: 'spo', label: 'São Paulo', description: 'SP' },
  { value: 'rio', label: 'Rio de Janeiro', description: 'RJ' },
  { value: 'bhz', label: 'Belo Horizonte', description: 'MG' },
  { value: 'cwb', label: 'Curitiba', description: 'PR' },
  { value: 'rec', label: 'Recife', description: 'PE' },
]

export default function Demo() {
  const [value, setValue] = useState<string[]>(['rec'])
  return (
    <div className="w-full max-w-sm">
      <Combobox.Field
        label="Cidades atendidas"
        placeholder="Digite para buscar"
        options={cities}
        value={value}
        onChange={setValue}
        multiple
        labels={{
          empty: 'Nenhuma cidade com esse nome',
          loading: 'Buscando',
          error: 'A busca falhou. Tente de novo.',
          clear: 'Limpar tudo',
          remove: (label) => `Tirar ${label}`,
        }}
      />
    </div>
  )
}
