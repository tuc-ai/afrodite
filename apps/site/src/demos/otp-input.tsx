'use client'

import { OtpInput } from 'afrodite'
import { useState } from 'react'

const positions = [0, 1, 2, 3, 4, 5]

export default function Demo() {
  const [code, setCode] = useState('42')
  return (
    <OtpInput.Root label="Código de seis dígitos" value={code} onChange={setCode} length={6}>
      {positions.map((index) => (
        <OtpInput.Digit key={index} index={index} label={`Dígito ${index + 1}`} />
      ))}
    </OtpInput.Root>
  )
}
