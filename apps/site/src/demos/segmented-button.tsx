'use client'

import { SegmentedButton } from 'afrodite'
import { useState } from 'react'

const periods = ['Dia', 'Semana', 'Mês']

export default function Demo() {
  const [period, setPeriod] = useState('Semana')
  return (
    <SegmentedButton.Root role="group" aria-label="Período" className="w-full max-w-xs">
      {periods.map((item) => (
        <SegmentedButton.Segment key={item} selected={item === period} onClick={() => setPeriod(item)}>
          {item}
        </SegmentedButton.Segment>
      ))}
    </SegmentedButton.Root>
  )
}
