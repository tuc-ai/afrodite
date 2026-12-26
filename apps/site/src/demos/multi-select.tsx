'use client'

import { MultiSelect } from 'afrodite'
import { useState } from 'react'

const status = [
  { value: 'open', label: 'Aberto', count: 128 },
  { value: 'waiting', label: 'Aguardando resposta', count: 43 },
  { value: 'done', label: 'Concluído', count: 902 },
]

export default function Demo() {
  const [value, setValue] = useState(['open'])
  return (
    <MultiSelect.Root
      className="w-full max-w-xs"
      label="Situação"
      placeholder="Todas"
      options={status}
      value={value}
      onChange={setValue}
      locale="pt-BR"
      labels={{
        selected: (count) => (count === 1 ? '1 selecionada' : `${count} selecionadas`),
        clear: 'Limpar',
        search: 'Buscar situação',
        empty: 'Nenhuma situação com esse nome',
      }}
    >
      <MultiSelect.Label />
      <MultiSelect.Trigger />
      <MultiSelect.Panel>
        <MultiSelect.Search />
        <MultiSelect.List />
        <MultiSelect.Footer />
      </MultiSelect.Panel>
    </MultiSelect.Root>
  )
}
