import * as icons from 'afrodite/icons'
import type { Metadata } from 'next'
import { Code } from '@/ui/code'
import { IconGrid } from '@/ui/icon-grid'

export const metadata: Metadata = {
  title: 'Ícones',
  description: 'O conjunto de ícones da Afrodite, desenhado à mão, para web e app.',
}

type Glyph = (props: { className?: string }) => React.ReactNode

// Capital letter: the icons themselves, not the helpers of the module.
const glyphs = Object.entries(icons).filter(([name]) => /^[A-Z]/.test(name) && name !== 'Glyph') as [
  string,
  Glyph,
][]

export default function IconsPage() {
  return (
    <div className="band pt-14 lg:pt-20">
      <h1 className="title-xl">Ícones</h1>
      <p className="lead mt-5 max-w-2xl text-content-muted">
        Desenho próprio, cheio, em grade de 24. Eles seguem a cor do texto em volta e não falam com o leitor
        de tela: quem fala é o texto ao lado ou o nome do botão.
      </p>
      <IconGrid icons={glyphs.map(([name, Icon]) => ({ name, node: <Icon className="size-6" /> }))} />
      <section className="mt-20 grid items-start gap-8 lg:grid-cols-2">
        <Code title="No site">{`
import { Bell } from 'afrodite/icons'

<Bell className="size-5" />`}</Code>
        <Code title="No app, só entra o ícone que você importa">{`
import { Icon } from 'afrodite/native'
import { bell } from 'afrodite/icons/bell'

<Icon data={bell} size={20} />`}</Code>
      </section>
    </div>
  )
}
