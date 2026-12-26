'use client'

import Link from 'next/link'
import { type ComponentType, type LazyExoticComponent, lazy, Suspense, useState } from 'react'
import { catalog, entries } from '@/catalog'

const demos: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  entries.map(({ slug }) => [slug, lazy(() => import(`@/demos/${slug}`))]),
)

/** The list on the left, the live piece on the right (from the desktop up). */
export const ComponentGallery = () => {
  const [slug, setSlug] = useState('kpi-card')
  const Demo = demos[slug]
  const name = entries.find((entry) => entry.slug === slug)?.name
  return (
    <div className="mt-14 grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="grid gap-14">
        {catalog.map(({ group, items }) => (
          <section key={group} aria-labelledby={group}>
            <h2 id={group} className="title-md mb-3">
              {group}
            </h2>
            <ul>
              {items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/componentes/${item.slug}/`}
                    onPointerEnter={() => setSlug(item.slug)}
                    onFocus={() => setSlug(item.slug)}
                    className={`-mx-3 grid gap-x-6 rounded-lg px-3 py-3 transition-colors sm:grid-cols-[11rem_1fr] ${slug === item.slug ? 'lg:bg-accent-subtle' : ''}`}
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="text-content-muted">{item.about}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="sticky top-24 h-[min(40rem,calc(100dvh-8rem))] max-lg:hidden">
        <div
          inert
          className="grid h-full place-items-center overflow-hidden rounded-2xl border border-border bg-surface-raised p-10"
        >
          <Suspense fallback={null}>
            <div key={slug} className="animate-rise flex w-full justify-center">
              {Demo ? <Demo /> : null}
            </div>
          </Suspense>
        </div>
        <p className="mt-3 text-center font-brand text-xl">{name}</p>
      </div>
    </div>
  )
}
