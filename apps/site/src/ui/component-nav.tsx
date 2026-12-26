'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { catalog } from '@/catalog'

const List = () => {
  const path = usePathname()
  return catalog.map(({ group, items }) => (
    <div key={group} className="mb-6">
      <p className="mb-1 px-3 font-brand text-content text-lg">{group}</p>
      <ul>
        {items.map(({ slug, name }) => (
          <li key={slug}>
            <Link
              href={`/componentes/${slug}/`}
              aria-current={path === `/componentes/${slug}/` ? 'page' : undefined}
              className="flex min-h-9 items-center rounded-md px-3 text-content-muted text-sm hover:bg-surface-hover hover:text-content aria-[current]:bg-accent-subtle aria-[current]:font-medium aria-[current]:text-accent-subtle-content max-lg:min-h-11"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ))
}

export const ComponentNav = () => (
  <>
    <nav
      aria-label="Componentes"
      className="sticky top-16 max-h-[calc(100dvh-4rem)] w-56 shrink-0 overflow-y-auto py-10 [scrollbar-width:thin] max-lg:hidden"
    >
      <List />
    </nav>
    <details className="mt-6 rounded-lg border border-border lg:hidden">
      <summary className="flex min-h-12 cursor-pointer items-center px-4 text-sm">
        Todos os componentes
      </summary>
      <nav aria-label="Componentes" className="max-h-96 overflow-y-auto border-border border-t p-2 pt-4">
        <List />
      </nav>
    </details>
  </>
)
