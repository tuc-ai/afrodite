'use client'

import { Select } from 'afrodite'
import { useState } from 'react'

const teams = [
  { value: 'support', label: 'Atendimento' },
  { value: 'finance', label: 'Financeiro' },
  { value: 'field', label: 'Campo' },
  { value: 'legal', label: 'Jurídico (sem vagas)', disabled: true },
]

export default function Demo() {
  const [team, setTeam] = useState('')
  return (
    <div className="w-full max-w-xs">
      <Select.Field
        label="Time"
        placeholder="Escolha o time"
        options={teams}
        value={team}
        onChange={(event) => setTeam(event.currentTarget.value)}
      />
    </div>
  )
}
