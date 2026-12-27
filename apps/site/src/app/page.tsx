import { Button } from 'afrodite'
import Link from 'next/link'
import { entries } from '@/catalog'
import { INSTALL } from '@/site'
import { Anatomy } from '@/ui/anatomy'
import { Code } from '@/ui/code'
import { FoamField } from '@/ui/foam-field'
import { Girdle } from '@/ui/girdle'
import { Hero } from '@/ui/hero'
import { Phone } from '@/ui/phone'

const more = 'font-medium text-accent underline decoration-2 underline-offset-6 hover:decoration-coral'

const snippet = (source: string) => `
import { Card, Chip } from '${source}'

<Card.Root>
  <Card.Title>Rua das Palmeiras, 210</Card.Title>
  <Chip.Root variant="success">Confirmada</Chip.Root>
</Card.Root>`

export default function Home() {
  return (
    <>
      <Hero />

      <section className="band pt-20 lg:pt-28" aria-labelledby="porque">
        <h2 id="porque" className="title-xl max-w-4xl">
          Por que Afrodite?
        </h2>
        <div className="mt-8 grid gap-x-16 gap-y-6 lg:grid-cols-2">
          <p className="title-md">
            Para os gregos, ela era a deusa do amor, da beleza e do desejo. Quando Afrodite chegava, todo
            mundo olhava.
          </p>
          <div className="lead grid content-start gap-4 text-content-muted">
            <p>
              É o que a gente quer de uma tela: que dê vontade de usar. Mas aparência sem estrutura se desfaz
              na segunda página, no segundo produto, no segundo time.
            </p>
            <p>Três partes do mito explicam como este sistema resolve isso.</p>
          </div>
        </div>
      </section>

      <section className="band mt-28 grid items-center gap-x-20 gap-y-12 lg:mt-40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <h3 className="title-lg">Ela nasceu da espuma</h3>
          <p className="lead mt-5 text-content-muted">
            Hesíodo conta que a deusa surgiu da espuma do mar, <i lang="grc-Latn">aphros</i> em grego. Aqui a
            espuma são os tokens: cor, letra, espaço, canto e movimento. São coisas pequenas, e tudo no
            sistema sai delas.
          </p>
          <p className="mt-7">
            <Link href="/fundamentos/" className={more}>
              Ver os fundamentos
            </Link>
          </p>
        </div>
        <FoamField />
      </section>

      <section className="band mt-32 lg:mt-48">
        <div className="mb-12 max-w-2xl">
          <h3 className="title-lg">Chegou numa concha</h3>
          <p className="lead mt-5 text-content-muted">
            A concha é dura e regular: as nervuras saem do mesmo ponto e nenhuma inventa outro caminho. Ela é
            a nossa estrutura. São {entries.length} componentes feitos de partes com nome, e a mesma parte tem
            o mesmo nome no site e no app.
          </p>
        </div>
        <Anatomy />
        <p className="mt-8">
          <Link href="/componentes/" className={more}>
            Ver os componentes
          </Link>
        </p>
      </section>

      <section className="band mt-32 lg:mt-48">
        <div className="mb-12 max-w-2xl">
          <h3 className="title-lg">E tinha um cinto que encantava</h3>
          <p className="lead mt-5 text-content-muted">
            Na Ilíada, quem vestia o cinto de Afrodite ficava irresistível. Um dia ela o emprestou a Hera, que
            continuou sendo Hera, só que com outro encanto. O preset é esse cinto, e serve em qualquer
            produto. Arraste para passar de um tema ao outro.
          </p>
        </div>
        <Girdle />
        <p className="mt-8">
          <Link href="/presets/" className={more}>
            Entender os presets
          </Link>
        </p>
      </section>

      <section className="band mt-32 grid items-center gap-x-20 gap-y-12 lg:mt-48 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h2 className="title-lg">No site e no app, a mesma conversa</h2>
          <p className="lead mt-5 text-content-muted">
            Quem sabe montar uma tela no site sabe montar no app. A tela ao lado é React Native de verdade,
            rodando aqui no navegador, com o preset que você escolheu lá em cima.
          </p>
          <div className="mt-8 grid gap-4">
            <Code title="No site">{snippet('afrodite')}</Code>
            <Code title="No app">{snippet('afrodite/native')}</Code>
          </div>
        </div>
        <Phone />
      </section>

      <section className="band mt-32 lg:mt-48" aria-labelledby="comecar">
        <h2 id="comecar" className="title-lg max-w-3xl">
          Instale, escolha o preset e comece pela primeira tela
        </h2>
        <Code lang="bash" className="mt-10">
          {INSTALL}
        </Code>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button.Root asChild size="lg">
            <Link href="/comecar/">Ler o passo a passo</Link>
          </Button.Root>
          <Button.Root asChild size="lg" appearance="outline">
            <Link href="/marca/">Conhecer a marca</Link>
          </Button.Root>
        </div>
      </section>
    </>
  )
}
