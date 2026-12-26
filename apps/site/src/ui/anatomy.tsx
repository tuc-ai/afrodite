'use client'

import { Button, SectionCard } from 'afrodite'
import { useState } from 'react'

const parts = [
  ['Root', 'section-card:root', 'O contorno. Segura as outras partes.'],
  ['Title', 'section-card:title', 'O nome do bloco.'],
  ['Description', 'section-card:description', 'Uma linha de apoio, se precisar.'],
  ['Actions', 'section-card:actions', 'O que dá para fazer ali.'],
  ['Definition.List', 'section-card:definition:list', 'Pares de nome e valor.'],
] as const

/** Point at a name and the part answers: the same mark the tests use (`data-tag`). */
export const Anatomy = () => {
  const [lit, setLit] = useState<string>('section-card:title')
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <style>{`[data-anatomy] [data-tag="${lit}"]{outline:2px solid var(--coral);outline-offset:5px;border-radius:.5rem}`}</style>
      <div data-anatomy className="rounded-2xl bg-surface-canvas p-5 sm:p-10">
        <SectionCard.Root>
          <SectionCard.Header>
            <SectionCard.Heading>
              <SectionCard.Title>Visita de quinta</SectionCard.Title>
              <SectionCard.Description>Confirmada ontem, às 18h</SectionCard.Description>
            </SectionCard.Heading>
            <SectionCard.Actions>
              <Button.Root size="sm" appearance="outline">
                Remarcar
              </Button.Root>
            </SectionCard.Actions>
          </SectionCard.Header>
          <SectionCard.Definition.List>
            <SectionCard.Definition.Item>
              <SectionCard.Definition.Term>Quem vai</SectionCard.Definition.Term>
              <SectionCard.Definition.Value>Marina Duarte</SectionCard.Definition.Value>
            </SectionCard.Definition.Item>
            <SectionCard.Definition.Item>
              <SectionCard.Definition.Term>Onde</SectionCard.Definition.Term>
              <SectionCard.Definition.Value>Recife</SectionCard.Definition.Value>
            </SectionCard.Definition.Item>
          </SectionCard.Definition.List>
        </SectionCard.Root>
      </div>
      <ul>
        {parts.map(([name, tag, role]) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={lit === tag}
              onClick={() => setLit(tag)}
              onPointerEnter={() => setLit(tag)}
              className="block w-full rounded-lg px-4 py-3 text-left transition-colors aria-pressed:bg-accent-subtle"
            >
              <code className="text-sm">SectionCard.{name}</code>
              <span className="block text-content-muted text-sm">{role}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
