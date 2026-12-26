'use client'

import { StateNotice, TextField, toast } from 'afrodite'
import { type ReactNode, useDeferredValue, useState } from 'react'

export const IconGrid = ({ icons }: { icons: { name: string; node: ReactNode }[] }) => {
  const [query, setQuery] = useState('')
  const wanted = useDeferredValue(query.trim().toLowerCase())
  const found = icons.filter(({ name }) => name.toLowerCase().includes(wanted))
  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(`import { ${name} } from 'afrodite/icons'`)
      toast({ tone: 'success', message: `Import de ${name} copiado` })
    } catch {
      toast({ tone: 'danger', message: 'O navegador não deixou copiar.' })
    }
  }
  return (
    <div className="mt-12">
      <div className="max-w-sm">
        <TextField.Field
          label="Buscar ícone"
          type="search"
          placeholder="calendar"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          hint={`${found.length} de ${icons.length}. Os nomes são em inglês, como no código.`}
        />
      </div>
      {found.length ? (
        <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-1">
          {found.map(({ name, node }) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => copy(name)}
                className="flex h-24 w-full flex-col items-center justify-center gap-3 rounded-lg px-1 text-content transition-colors hover:bg-accent-subtle hover:text-accent-subtle-content"
              >
                {node}
                <span className="w-full truncate text-center text-content-muted text-xs">{name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <StateNotice.Root tone="empty" className="mt-12">
          <StateNotice.Illustration tone="empty" />
          <StateNotice.Content>
            <StateNotice.Title>Nenhum ícone com “{query}”</StateNotice.Title>
            <StateNotice.Text>Tente em inglês e no singular, como “user” ou “map”.</StateNotice.Text>
          </StateNotice.Content>
        </StateNotice.Root>
      )}
    </div>
  )
}
