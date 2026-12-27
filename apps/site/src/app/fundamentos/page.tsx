import { radius, space, target, text } from 'afrodite/tokens'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Code } from '@/ui/code'
import { BrandRamp, ContrastReport, MotionDemo, SemanticColors } from '@/ui/foundations'

export const metadata: Metadata = {
  title: 'Fundamentos',
  description: 'Cor, contraste, tipografia, espaço, cantos, sombra, movimento e área de toque.',
}

const Section = ({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) => (
  <section className="mt-24 first-of-type:mt-16">
    <h2 className="title-lg">{title}</h2>
    <p className="mt-3 mb-10 max-w-2xl text-content-muted">{intro}</p>
    {children}
  </section>
)

const shadows = [
  ['shadow-card', 'Cartão parado'],
  ['shadow-overlay', 'Menu e popover'],
  ['shadow-floating', 'Painel solto'],
  ['shadow-modal', 'Modal'],
] as const

const sample: Partial<Record<keyof typeof text, string>> = {
  '5xl': 'Página de entrada',
  '4xl': 'Título de campanha',
  '3xl': 'Número de destaque',
  '2xl': 'Título de página',
  xl: 'Título de bloco',
  lg: 'Título de cartão',
  base: 'Leitura longa e campo de texto',
  sm: 'O corpo da interface: tabela, botão, menu',
  xs: 'Apoio, legenda e situação',
}

export default function FoundationsPage() {
  return (
    <div className="band pt-14 lg:pt-20">
      <h1 className="title-xl">Fundamentos</h1>
      <p className="lead mt-5 max-w-2xl text-content-muted">
        Só a cor e a letra dos títulos mudam com o preset. Troque o preset no topo da página e veja o que muda
        aqui. O resto fica igual em todos os produtos, na web e no app.
      </p>

      <Section
        title="Cor da marca"
        intro="Onze tons, do 50 ao 950. No tema claro a ação usa o 700; no escuro, o 400. Clique em um tom para copiar."
      >
        <BrandRamp />
      </Section>

      <Section
        title="Cor com função"
        intro="Na tela a gente não escolhe o tom, escolhe a função. Assim o tema escuro e os outros presets funcionam sem mexer em nada."
      >
        <SemanticColors />
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          <Code title="No site">{`<p className="bg-surface-card text-content-muted">Conferido hoje</p>`}</Code>
          <Code title="No app">{`<Text tone="content-muted">Conferido hoje</Text>`}</Code>
        </div>
      </Section>

      <Section
        title="Contraste"
        intro="A conta é feita sobre os tokens. Um preset novo que não passa derruba os testes do pacote antes de ser publicado."
      >
        <ContrastReport />
      </Section>

      <Section
        title="Tipografia"
        intro="A interface usa Inter. O corpo é 14, porque é o tamanho de tabela, botão e menu."
      >
        <ul className="divide-y divide-border border-border border-y">
          {Object.entries(text)
            .toReversed()
            .filter(([name]) => name in sample)
            .map(([name, [size, line]]) => (
              <li key={name} className="grid items-baseline gap-x-8 gap-y-1 py-4 sm:grid-cols-[8rem_1fr]">
                <span className="text-content-muted text-sm">
                  <code className="mr-3 text-content">{name}</code>
                  {size}/{line}
                </span>
                <span
                  className="font-semibold"
                  style={{ fontSize: `min(${size}px, 11vw)`, lineHeight: line / size }}
                >
                  {sample[name as keyof typeof text]}
                </span>
              </li>
            ))}
        </ul>
      </Section>

      <Section title="Espaço" intro="Tudo anda de 4 em 4. É a mesma conta no site, em px, e no app, em dp.">
        <ul className="grid gap-2">
          {Object.entries(space)
            .map(([name, size]) => [Number(name), size] as const)
            .filter(([, size]) => size > 0)
            .toSorted(([a], [b]) => a - b)
            .map(([name, size]) => (
              <li key={name} className="flex items-center gap-4 text-sm">
                <code className="w-10">{name}</code>
                <span className="w-8 text-content-muted tabular-nums">{size}</span>
                <span aria-hidden className="h-5 rounded-sm bg-accent" style={{ width: size * 2.5 }} />
              </li>
            ))}
        </ul>
      </Section>

      <Section
        title="Cantos"
        intro="Peça maior, canto maior. O que está dentro nunca é mais redondo do que o que está fora."
      >
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {Object.entries(radius).map(([name, size]) => (
            <li key={name}>
              <span
                aria-hidden
                className="block aspect-square border-2 border-accent bg-accent-subtle"
                style={{ borderRadius: size }}
              />
              <p className="mt-3 text-sm">
                <code>{name}</code>{' '}
                <span className="text-content-muted">{name === 'full' ? 'pílula' : size}</span>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Sombra"
        intro="A sombra diz a que altura a peça está. No escuro, quem faz esse trabalho é a cor da superfície."
      >
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {shadows.map(([name, role]) => (
            <li key={name}>
              <span
                aria-hidden
                className="block h-36 rounded-xl bg-surface-overlay"
                style={{ boxShadow: `var(--${name})` }}
              />
              <p className="mt-5 text-sm">
                <code>{name}</code>
                <span className="block text-content-muted">{role}</span>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Movimento"
        intro="Nada passa de 300 ms, e sair é mais rápido do que entrar. Quem pede menos movimento no sistema recebe a troca sem animação."
      >
        <MotionDemo />
      </Section>

      <Section
        title="Área de toque"
        intro="A medida dos botões e campos no tamanho padrão. No app, o que é desenhado menor responde ao toque nesta área inteira. No site, os tamanhos compactos são para tela com mouse."
      >
        <div className="flex flex-wrap items-end gap-12">
          {(['web', 'app'] as const).map((place) => (
            <div key={place}>
              <span
                aria-hidden
                className="grid place-items-center rounded-md border-2 border-accent border-dashed"
                style={{ width: target[place] * 2, height: target[place] * 2 }}
              >
                <span className="size-10 rounded-full bg-accent" />
              </span>
              <p className="mt-3 text-sm">
                {target[place]} por {target[place]}{' '}
                <span className="text-content-muted">{place === 'web' ? 'no site' : 'no app'}</span>
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
