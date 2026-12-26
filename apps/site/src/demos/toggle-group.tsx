'use client'

import { ToggleGroup } from 'afrodite'
import { LayoutGrid, List } from 'afrodite/icons'
import { useState } from 'react'

export default function Demo() {
  const [view, setView] = useState('cards')
  return (
    <ToggleGroup.Root
      name="view"
      aria-label="Modo de ver"
      className="w-40"
      value={view}
      onValueChange={setView}
    >
      <ToggleGroup.Item value="cards" aria-label="Cartões">
        <LayoutGrid className="size-5" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="list" aria-label="Lista">
        <List className="size-5" />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
