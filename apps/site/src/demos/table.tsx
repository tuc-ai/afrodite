'use client'

import { ariaSort, Chip, Table, type TableSortDirection } from 'afrodite'
import { useState } from 'react'

const people = [
  { name: 'Marina Duarte', city: 'Recife', visits: 42, active: true },
  { name: 'Caio Nunes', city: 'Curitiba', visits: 17, active: true },
  { name: 'Lia Prado', city: 'São Paulo', visits: 29, active: false },
]

export default function Demo() {
  const [direction, setDirection] = useState<TableSortDirection>('desc')
  const rows = [...people].sort((a, b) => (direction === 'asc' ? a.visits - b.visits : b.visits - a.visits))
  return (
    <Table.Wrapper className="w-full">
      <Table.Scroll>
        <Table.Root className="min-w-xl">
          <Table.Header.Root>
            <Table.Header.Row>
              <Table.Header.Cell>Pessoa</Table.Header.Cell>
              <Table.Header.Cell>Cidade</Table.Header.Cell>
              <Table.Header.Cell aria-sort={ariaSort(direction)}>
                <Table.Header.Sort
                  direction={direction}
                  onClick={() => setDirection(direction === 'asc' ? 'desc' : 'asc')}
                >
                  Visitas
                </Table.Header.Sort>
              </Table.Header.Cell>
              <Table.Header.Cell>Situação</Table.Header.Cell>
            </Table.Header.Row>
          </Table.Header.Root>
          <Table.Body.Root>
            {rows.map((person) => (
              <Table.Body.Row key={person.name}>
                <Table.Body.Cell>{person.name}</Table.Body.Cell>
                <Table.Body.Cell>{person.city}</Table.Body.Cell>
                <Table.Body.Cell className="tabular-nums">{person.visits}</Table.Body.Cell>
                <Table.Body.Cell>
                  <Chip.Root variant={person.active ? 'success' : 'neutral'}>
                    {person.active ? 'Em campo' : 'De folga'}
                  </Chip.Root>
                </Table.Body.Cell>
              </Table.Body.Row>
            ))}
          </Table.Body.Root>
        </Table.Root>
      </Table.Scroll>
    </Table.Wrapper>
  )
}
