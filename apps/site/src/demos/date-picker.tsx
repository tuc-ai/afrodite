'use client'

import { DatePicker } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null })
  return (
    <DatePicker.Root
      className="w-full max-w-xs"
      mode="range"
      value={range}
      onChange={setRange}
      label="Período"
      placeholder="Escolha as datas"
      locale="pt-BR"
      labels={{ previousMonth: 'Mês anterior', nextMonth: 'Próximo mês', clear: 'Limpar', apply: 'Aplicar' }}
    >
      <DatePicker.Label>Período</DatePicker.Label>
      <DatePicker.Trigger />
      <DatePicker.Panel>
        <DatePicker.Nav.Root>
          <DatePicker.Nav.Previous />
          <DatePicker.Nav.Months />
          <DatePicker.Nav.Next />
        </DatePicker.Nav.Root>
        <DatePicker.Months />
        <DatePicker.Footer>
          <DatePicker.Clear>Limpar</DatePicker.Clear>
          <DatePicker.Apply>Aplicar</DatePicker.Apply>
        </DatePicker.Footer>
      </DatePicker.Panel>
    </DatePicker.Root>
  )
}
