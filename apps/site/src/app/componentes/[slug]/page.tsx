import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import * as afrodite from 'afrodite'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ComponentType } from 'react'
import { entries } from '@/catalog'
import { Code } from '@/ui/code'
import { ComponentNav } from '@/ui/component-nav'
import { DemoStage } from '@/ui/demo-stage'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => entries.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const { slug } = await params
  const entry = entries.find((item) => item.slug === slug)
  return { title: entry?.name, description: entry?.about }
}

/** `{ Root, Header: { Cell } }` becomes `['Root', 'Header.Cell']`: the list comes from the package, never by hand. */
const partsOf = (value: unknown, path: string[] = []): string[] =>
  typeof value === 'object' && value !== null && !('$$typeof' in value)
    ? Object.entries(value).flatMap(([key, child]) => partsOf(child, [...path, key]))
    : [path.join('.')]

const nativeSample = (name: string) => `import { ${name} } from 'afrodite/native'`

export default async function ComponentPage({ params }: Params) {
  const { slug } = await params
  const index = entries.findIndex((item) => item.slug === slug)
  const entry = entries[index]
  if (!entry) notFound()
  const { default: Demo } = (await import(`@/demos/${slug}`)) as { default: ComponentType }
  const source = await readFile(join(process.cwd(), 'src/demos', `${slug}.tsx`), 'utf8')
  // biome-ignore lint/performance/noDynamicNamespaceImportAccess: server only, and the page is static
  const parts = partsOf(afrodite[entry.name as keyof typeof afrodite])
  const [previous, next] = [entries[index - 1], entries[index + 1]]
  return (
    <div className="band lg:flex lg:gap-14">
      <ComponentNav />
      <article className="min-w-0 flex-1 py-10 lg:py-14">
        <h1 className="title-lg">{entry.name}</h1>
        <p className="lead mt-3 max-w-2xl text-content-muted">{entry.about}</p>
        <section className="mt-10" aria-label="Exemplo">
          <h2 className="sr-only">Exemplo</h2>
          <DemoStage slug={slug} name={entry.name} parts={parts}>
            <Demo />
          </DemoStage>
        </section>
        <Code className="mt-6">{source.replace("'use client'\n\n", '')}</Code>
        <div className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-2">
          <section>
            <h2 className="title-md">Quando usar</h2>
            <p className="mt-2 text-content-muted">{entry.use}</p>
          </section>
          <section>
            <h2 className="title-md">Quando não usar</h2>
            <p className="mt-2 text-content-muted">{entry.avoid}</p>
          </section>
        </div>
        <section className="mt-14">
          <h2 className="title-md">No app</h2>
          {entry.native ? (
            <>
              <p className="mt-2 mb-5 max-w-2xl text-content-muted">
                O mesmo nome, as mesmas partes e as mesmas opções. Muda só de onde ele vem.
              </p>
              <Code>{nativeSample(entry.name)}</Code>
            </>
          ) : (
            <p className="mt-2 max-w-2xl text-content-muted">
              Ainda não existe em React Native. Quando uma tela do app precisar dele, ele entra em{' '}
              <code className="text-content text-sm">afrodite/native</code> com este mesmo nome e estas mesmas
              partes.
            </p>
          )}
        </section>
        <nav
          aria-label="Anterior e próximo"
          className="mt-16 flex justify-between gap-4 border-border border-t pt-6"
        >
          {previous ? (
            <Link
              href={`/componentes/${previous.slug}/`}
              className="min-h-11 font-brand text-xl hover:text-accent"
            >
              {previous.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/componentes/${next.slug}/`}
              className="min-h-11 text-right font-brand text-xl hover:text-accent"
            >
              {next.name}
            </Link>
          ) : null}
        </nav>
      </article>
    </div>
  )
}
