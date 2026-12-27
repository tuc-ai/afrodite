import type { Metadata } from 'next'
import { Code } from '@/ui/code'
import { PresetCards } from '@/ui/preset-cards'
import { PresetLab } from '@/ui/preset-lab'

export const metadata: Metadata = {
  title: 'Presets',
  description:
    'Céu, Mar e Hera: os temas prontos da Afrodite, o que um preset muda, o que não muda e como criar outro.',
}

const changes = [
  ['Onze tons da marca', 'Do 50 ao 950'],
  ['Matiz das superfícies escuras', 'Um traço da marca no quase preto'],
  ['Superfície de marca', 'Entrada, capa, abertura'],
  ['Cores dos gráficos', 'Seis no claro e seis no escuro'],
  ['Letra', 'A dos títulos de página pública e a da interface'],
] as const

const stays = [
  ['Componentes e partes', 'Nomes, opções e comportamento'],
  ['Espaço, cantos e tamanhos', 'A grade de 4 e a escala de letra'],
  ['Movimento', 'Duração e curva'],
  ['Cores de aviso', 'Sucesso, atenção, erro e informação'],
  ['Regras de uso e de texto', 'Valem para todos os produtos'],
] as const

const List = ({ title, items }: { title: string; items: typeof changes | typeof stays }) => (
  <section>
    <h2 className="title-md mb-4">{title}</h2>
    <ul className="divide-y divide-border border-border border-y">
      {items.map(([name, note]) => (
        <li key={name} className="flex flex-wrap justify-between gap-x-6 py-3.5">
          <span>{name}</span>
          <span className="text-content-muted text-sm">{note}</span>
        </li>
      ))}
    </ul>
  </section>
)

export default function PresetsPage() {
  return (
    <div className="band pt-14 lg:pt-20">
      <h1 className="title-xl max-w-4xl">O cinto serve em qualquer produto</h1>
      <p className="lead mt-5 mb-12 max-w-2xl text-content-muted">
        O preset é o tema que o produto veste. Hoje são três, e nenhum tem dono: escolha o que combina. Tudo o
        que não está nele é igual para todo mundo, de propósito.
      </p>
      <PresetCards />
      <div className="mt-20 grid gap-x-16 gap-y-12 lg:mt-28 lg:grid-cols-2">
        <List title="O preset muda" items={changes} />
        <List title="Ninguém muda" items={stays} />
      </div>

      <section className="mt-28 lg:mt-36">
        <h2 className="title-lg">Experimente um tema novo</h2>
        <p className="mt-3 mb-10 max-w-2xl text-content-muted">
          Mexa na cor. A tela é a mesma, e o contraste é medido a cada passo, no claro e no escuro.
        </p>
        <PresetLab />
      </section>

      <section className="mt-28 lg:mt-36">
        <h2 className="title-lg">Criar um preset</h2>
        <ol className="mt-10 grid gap-14">
          <li className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div>
              <h3 className="font-medium text-lg">Escreva o arquivo</h3>
              <p className="mt-2 text-content-muted">
                Um por tema, em{' '}
                <code className="text-content text-sm">packages/afrodite/src/tokens/presets</code>. O nome é
                do tema, nunca do produto. O editor avisa se faltar algum campo.
              </p>
            </div>
            <Code title="uva.ts">{`
import { definePreset } from '../preset.ts'

export const uva = definePreset({
  name: 'uva',
  label: 'Uva',
  brand: { 50: 'oklch(0.98 0.01 320)', /* … */ 950: 'oklch(0.28 0.05 320)' },
  hue: 320,
  canvas: 'oklch(0.24 0.035 320)',
  accentSubtleDark: 'oklch(0.29 0.05 320)',
  chart: { light: [/* 6 */], dark: [/* 6 */] },
  fonts: { sans: 'Inter, sans-serif', display: 'Inter, sans-serif' },
})`}</Code>
          </li>
          <li className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div>
              <h3 className="font-medium text-lg">Coloque na lista e rode os testes</h3>
              <p className="mt-2 text-content-muted">
                Entrou na lista, nasceram o CSS do site e o tema do app. Se algum par de cor não tiver
                contraste, o teste diz qual.
              </p>
            </div>
            <Code title="presets/index.ts">{`export const presets = [ceu, mar, hera, uva] as const`}</Code>
          </li>
          <li className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div>
              <h3 className="font-medium text-lg">Use no produto</h3>
              <p className="mt-2 text-content-muted">
                Um produto importa um preset só. Se importar mais de um, como este site,{' '}
                <code className="text-content text-sm">data-preset</code> escolhe qual vale em cada pedaço da
                página.
              </p>
            </div>
            <div className="grid gap-4">
              <Code title="No site" lang="css">{`@import "afrodite/presets/uva";`}</Code>
              <Code title="No app">{`<AfroditeProvider preset={uva}>`}</Code>
            </div>
          </li>
        </ol>
      </section>
    </div>
  )
}
