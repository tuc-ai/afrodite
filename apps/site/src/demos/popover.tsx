'use client'

import { Button, Popover } from 'afrodite'
import { useRef, useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const anchor = useRef<HTMLDivElement>(null)
  return (
    <div ref={anchor}>
      <Button.Root appearance="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
        Quem está nesta tela
      </Button.Root>
      <Popover.Anchored
        open={open}
        anchorRef={anchor}
        onDismiss={() => setOpen(false)}
        label="Pessoas nesta tela"
      >
        <ul className="grid gap-2 p-4 text-sm">
          <li>Marina Duarte</li>
          <li>Caio Nunes</li>
        </ul>
      </Popover.Anchored>
    </div>
  )
}
