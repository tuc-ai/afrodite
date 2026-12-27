import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { INSTALL, REPOSITORY } from '@/site'
import { Code } from '@/ui/code'

export const metadata: Metadata = {
  title: 'Começar',
  description: 'Como instalar a Afrodite no site e no app.',
}

const Step = ({ title, text, children }: { title: string; text: ReactNode; children: ReactNode }) => (
  <li className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
    <div>
      <h3 className="font-medium text-lg">{title}</h3>
      <p className="mt-2 text-content-muted">{text}</p>
    </div>
    <div className="grid min-w-0 content-start gap-4">{children}</div>
  </li>
)

const Inline = ({ children }: { children: ReactNode }) => (
  <code className="text-content text-sm">{children}</code>
)

export default function StartPage() {
  return (
    <div className="band pt-14 lg:pt-20">
      <h1 className="title-xl">Começar</h1>
      <p className="lead mt-5 max-w-2xl text-content-muted">
        São três passos no site e três no app. O pacote é o mesmo para os dois.
      </p>

      <div className="mt-10 max-w-3xl rounded-xl bg-warning-subtle p-5 text-warning-subtle-content">
        <p className="font-medium">Instale pelo endereço completo</p>
        <p className="mt-1 text-sm">
          No npm existe outro pacote chamado <code>afrodite</code>, que não é nosso. Por isso o nosso vem das
          versões publicadas no GitHub. O nome no código continua sendo só <code>afrodite</code>.
        </p>
      </div>

      <section className="mt-20">
        <h2 className="title-lg">No site</h2>
        <ol className="mt-10 grid gap-14">
          <Step title="Instale" text="React 19 e Tailwind CSS 4 já precisam estar no projeto.">
            <Code lang="bash">{INSTALL}</Code>
          </Step>
          <Step
            title="Importe o CSS e o preset que escolheu"
            text="A ordem é esta: Tailwind, base e preset. As classes de cor, como bg-surface e text-accent, passam a existir."
          >
            <Code lang="css" title="globals.css">{`
@import "tailwindcss";
@import "afrodite/css";
@import "afrodite/presets/ceu"; /* ou mar, ou hera */`}</Code>
          </Step>
          <Step
            title="Use"
            text={
              <>
                Para o tema escuro, coloque a classe <Inline>dark</Inline> no <Inline>html</Inline>. O resto
                se ajusta.
              </>
            }
          >
            <Code title="page.tsx">{`
import { Button, Card } from 'afrodite'

export default function Page() {
  return (
    <Card.Root>
      <Card.Title>Visita de quinta</Card.Title>
      <Button.Root>Confirmar</Button.Root>
    </Card.Root>
  )
}`}</Code>
          </Step>
        </ol>
      </section>

      <section className="mt-28">
        <h2 className="title-lg">No app</h2>
        <ol className="mt-10 grid gap-14">
          <Step
            title="Instale"
            text={
              <>
                Junto vai o <Inline>react-native-svg</Inline>, que desenha os ícones.
              </>
            }
          >
            <Code lang="bash">{`${INSTALL}\nnpx expo install react-native-svg expo-font @expo-google-fonts/inter`}</Code>
          </Step>
          <Step
            title="Carregue a letra e ponha o preset em volta"
            text="Sem o campo mode, o app acompanha o tema claro ou escuro do aparelho."
          >
            <Code title="App.tsx">{`
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter'
import { AfroditeProvider, ceu } from 'afrodite/native'

export default function App() {
  const [ready] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold })
  if (!ready) return null
  return (
    <AfroditeProvider preset={ceu}>
      <Home />
    </AfroditeProvider>
  )
}`}</Code>
          </Step>
          <Step
            title="Use"
            text="Os nomes são os mesmos do site. O que muda é o que muda no próprio React Native, como onPress."
          >
            <Code title="Home.tsx">{`
import { Button, Icon, Text, useTheme } from 'afrodite/native'
import { audioLines } from 'afrodite/icons/audio-lines'
import { View } from 'react-native'

export const Home = () => {
  const { colors, space } = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, padding: space[4] }}>
      <Text size="2xl" weight="semibold">Transcrições</Text>
      <Button.Root onPress={() => {}}>
        <Icon data={audioLines} size={20} />
        <Button.Text>Gravar</Button.Text>
      </Button.Root>
    </View>
  )
}`}</Code>
          </Step>
        </ol>
      </section>

      <section className="mt-28 max-w-3xl">
        <h2 className="title-lg">Mudar algo na Afrodite</h2>
        <p className="lead mt-4 text-content-muted">
          Falta um componente, uma opção ou um ícone? Mude na Afrodite, não no produto: assim o outro produto
          ganha também. O código, as regras e as versões estão no{' '}
          <a href={REPOSITORY} className="text-accent underline underline-offset-4 hover:decoration-coral">
            repositório
          </a>
          .
        </p>
      </section>
    </div>
  )
}
