'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

const kebab = (value: string) => value.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

type DemoStageProps = {
  slug: string
  name: string
  /** `Header.Title`, `Body.Cell`… */
  parts: string[]
  children: ReactNode
}

/** The live component and the names of its parts: pointing at a name lights the part up. */
export const DemoStage = ({ slug, name, parts, children }: DemoStageProps) => {
  const stage = useRef<HTMLDivElement>(null)
  const [present, setPresent] = useState<ReadonlySet<string>>(new Set())
  const [lit, setLit] = useState<string | null>(null)
  const tag = (part: string) => `${slug}:${part.split('.').map(kebab).join(':')}`

  // Which parts this example draws: only those can light up.
  useEffect(() => {
    const found = [...(stage.current?.querySelectorAll('[data-tag]') ?? [])].map(
      (node) => node.getAttribute('data-tag') ?? '',
    )
    setPresent(new Set(found))
  }, [])

  return (
    <div>
      {lit ? (
        <style>{`[data-stage] [data-tag="${lit}"]{outline:2px solid var(--coral);outline-offset:3px}`}</style>
      ) : null}
      <div
        ref={stage}
        data-stage
        className="grid min-h-64 place-items-center rounded-2xl border border-border bg-surface-raised p-6 sm:p-10"
      >
        {children}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-1 gap-y-1" aria-label={`Partes de ${name}`}>
        {parts.map((part) => {
          const mark = tag(part)
          return (
            <li
              key={part}
              onPointerEnter={() => setLit(present.has(mark) ? mark : null)}
              onPointerLeave={() => setLit(null)}
              className={`rounded-md px-2 py-1 font-mono text-xs transition-colors ${present.has(mark) ? 'text-content hover:bg-accent-subtle hover:text-accent-subtle-content' : 'text-content-subtle'}`}
            >
              {name}.{part}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
