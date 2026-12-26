import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import { fullHead, fullShell, HEAD } from '@/brand/shell'
import { AfroditeSymbol } from '@/brand/symbol'
import { wordmark } from '@/brand/wordmark'

export const metadata: Metadata = {
  title: 'Marca',
  description: 'O símbolo da Afrodite, como ele é construído, como usar e como a marca fala.',
}

const Wordmark = ({ className }: { className?: string }) => (
  <svg
    viewBox={`0 0 ${wordmark.width} ${wordmark.height}`}
    fill="currentColor"
    role="img"
    aria-label="Afrodite"
    className={className}
  >
    <path d={wordmark.d} />
  </svg>
)

const Construction = () => (
  <svg
    viewBox="-10 -6 84 74"
    className="w-full"
    role="img"
    aria-label="Construção do símbolo: onze pétalas a cada 17,5 graus, em volta do centro da cabeça"
  >
    <g className="stroke-border-strong" strokeWidth=".12" fill="none">
      {fullShell.map(({ angle }) => (
        <path
          key={angle}
          d="M0 0V-42"
          transform={`translate(${HEAD.x} ${HEAD.y}) rotate(${angle})`}
          strokeDasharray=".6 .6"
        />
      ))}
      <circle cx={HEAD.x} cy={HEAD.y} r="9.6" />
      <path d={`M${HEAD.x - 41} ${HEAD.y}A41 41 0 0 1 ${HEAD.x + 41} ${HEAD.y}`} />
    </g>
    <AfroditeSymbol
      x="0"
      y="0"
      width="64"
      height="64"
      className="text-accent"
      fillOpacity=".22"
      stroke="currentColor"
      strokeWidth=".22"
    />
    <circle cx={HEAD.x} cy={HEAD.y} r=".7" className="fill-coral" />
    <g className="fill-content text-[2.1px]" textAnchor="middle">
      <text x={HEAD.x + 6.8} y="-4">
        17,5°
      </text>
    </g>
    <path
      d={`M${HEAD.x} ${HEAD.y - 40}A40 40 0 0 1 ${HEAD.x + 40 * Math.sin((17.5 * Math.PI) / 180)} ${HEAD.y - 40 * Math.cos((17.5 * Math.PI) / 180)}`}
      className="stroke-coral"
      strokeWidth=".35"
      fill="none"
    />
    <ellipse
      cx={HEAD.x}
      cy={HEAD.y}
      rx={fullHead.rx}
      ry={fullHead.ry}
      transform={`rotate(${fullHead.tilt} ${HEAD.x} ${HEAD.y})`}
      className="stroke-coral"
      strokeWidth=".25"
      fill="none"
    />
  </svg>
)

const Download = ({ file, children }: { file: string; children: ReactNode }) => (
  <a
    href={`/arquivos/${file}`}
    download
    className="inline-flex min-h-11 items-center text-accent text-sm underline underline-offset-4 hover:decoration-coral"
  >
    {children}
  </a>
)

const versions = [
  { file: 'simbolo.svg', label: 'Nácar, para o mar', tone: 'nacre', box: 'bg-surface-canvas' },
  { file: 'simbolo-escuro.svg', label: 'Uma cor, escura', tone: 'mono', box: 'bg-nacre text-[#062424]' },
  {
    file: 'simbolo-claro.svg',
    label: 'Uma cor, clara',
    tone: 'mono',
    box: 'bg-accent text-content-onaccent',
  },
] as const

const misuse: readonly (readonly [string, ReactNode])[] = [
  ['Não estique', <AfroditeSymbol key="1" className="h-24 w-40 text-content" preserveAspectRatio="none" />],
  ['Não gire', <AfroditeSymbol key="2" className="size-28 -rotate-45 text-content" />],
  [
    'Não invente cor',
    <AfroditeSymbol key="3" className="size-28 text-[#7c3aed]" style={{ filter: 'hue-rotate(60deg)' }} />,
  ],
  ['Não apague', <AfroditeSymbol key="4" className="size-28 text-border" />],
]

const colors = [
  ['Mar', '#062424', 'Fundo da marca. Neste site ele acompanha o preset.', 'text-white'],
  ['Nácar', '#fff3ec', 'A pele da deusa e a letra sobre o mar.', 'text-[#2b0f0d]'],
  ['Coral', '#ff938c', 'O detalhe: sublinhado, seleção, ponta da pétala.', 'text-[#2b0f0d]'],
] as const

const voice = [
  ['Diga o que a pessoa vai conseguir', 'Convidar pessoa', 'Submeter'],
  [
    'Explique o erro e a saída',
    'A conexão caiu. Seus dados continuam aqui.',
    'Erro 503. Tente novamente mais tarde.',
  ],
  [
    'Fale do jeito que se fala',
    'Quando alguém abrir um pedido, ele aparece aqui.',
    'Não há registros a serem exibidos.',
  ],
] as const

const Section = ({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) => (
  <section className="band mt-28 lg:mt-36">
    <h2 className="title-lg">{title}</h2>
    <p className="mt-3 mb-10 max-w-2xl text-content-muted">{intro}</p>
    {children}
  </section>
)

export default function BrandPage() {
  return (
    <>
      <div className="relative overflow-hidden bg-surface-canvas text-content-oncanvas">
        <div className="band grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-24">
          <div>
            <h1 className="title-xl">A deusa dentro da concha</h1>
            <p className="lead mt-6 max-w-xl text-content-oncanvas/85">
              O símbolo mostra Afrodite no instante em que chega: a concha se abre atrás dela e os ombros
              ainda são mar. São onze pétalas porque a nossa escala de cor tem onze tons.
            </p>
          </div>
          <svg
            viewBox="-4 -1 72 66"
            className="w-full max-w-xl justify-self-center overflow-visible"
            aria-hidden="true"
          >
            <g transform={`translate(${HEAD.x} ${HEAD.y})`}>
              {fullShell.map(({ d, angle }, index) => (
                <path
                  key={angle}
                  d={d}
                  className="petal"
                  style={{ '--angle': `${angle}deg`, '--order': Math.abs(index - 5) } as CSSProperties}
                  fill={`color-mix(in oklab, var(--nacre), var(--coral) ${Math.round((Math.abs(angle) / 87.5) ** 1.2 * 100)}%)`}
                />
              ))}
            </g>
            <AfroditeSymbol
              tone="nacre"
              width="64"
              height="64"
              className="[&>path:not(:last-child)]:hidden"
            />
          </svg>
        </div>
      </div>

      <Section
        title="Como ele é construído"
        intro="Tudo sai do centro da cabeça. As pétalas abrem de 17,5 em 17,5 graus e encurtam para os lados. A cabeça inclina 9 graus, o bastante para ela não parecer um alvo."
      >
        <div className="rounded-2xl border border-border bg-surface-raised p-4 sm:p-10">
          <div className="mx-auto max-w-3xl">
            <Construction />
          </div>
        </div>
      </Section>

      <Section
        title="Versões"
        intro="Prefira a versão em nácar sobre o mar. Em uma cor só, ela vai em qualquer fundo que dê contraste."
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {versions.map(({ file, label, tone, box }) => (
            <li key={file}>
              <div className={`grid aspect-square place-items-center rounded-2xl ${box}`}>
                <AfroditeSymbol tone={tone} className="size-3/5" />
              </div>
              <p className="mt-3 text-sm">{label}</p>
              <Download file={file}>Baixar SVG</Download>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid items-center gap-x-16 gap-y-10 md:grid-cols-2">
          <div>
            <h3 className="title-md">Abaixo de 32 px, menos pétalas</h3>
            <p className="mt-2 text-content-muted">
              Onze pétalas viram um borrão quando ficam pequenas. A versão reduzida tem cinco, uma pérola e
              uma onda.
            </p>
            <Download file="simbolo-pequeno.svg">Baixar SVG</Download>
          </div>
          <div className="flex items-end gap-8 text-content">
            {[64, 40, 24, 16].map((size) => (
              <div key={size} className="grid justify-items-center gap-3">
                <AfroditeSymbol small={size < 32} width={size} height={size} />
                <span className="text-content-muted text-sm">{size}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="Com o nome"
        intro="Deixe em volta um respiro do tamanho da cabeça da deusa. Nada entra ali: nem texto, nem borda."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {(['nacre', 'mono'] as const).map((tone) => (
            <div key={tone}>
              <div
                className={`grid min-h-72 place-items-center rounded-2xl p-6 ${tone === 'nacre' ? 'bg-surface-canvas text-nacre' : 'border border-border bg-white text-[#062424]'}`}
              >
                <div className="flex items-center gap-4 border border-coral border-dashed p-6 sm:p-8">
                  <AfroditeSymbol tone={tone} className="size-20 sm:size-28" />
                  <Wordmark className="w-36 sm:w-52" />
                </div>
              </div>
              <Download file={tone === 'nacre' ? 'marca.svg' : 'marca-escura.svg'}>Baixar SVG</Download>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="O que não fazer"
        intro="O desenho já traz a proporção, o ângulo e a cor. Ele não precisa de ajuda."
      >
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {misuse.map(([label, art]) => (
            <li key={label}>
              <div className="grid h-52 place-items-center overflow-hidden rounded-2xl border border-border">
                {art}
              </div>
              <p className="mt-3 text-sm">{label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="As cores da casa"
        intro="Valem para a marca Afrodite e para este site. O Social App e o Trashout usam as próprias cores, que estão no preset de cada um."
      >
        <ul className="grid overflow-hidden rounded-2xl border border-border md:grid-cols-[2fr_1.4fr_1fr]">
          {colors.map(([name, hex, role, ink]) => (
            <li
              key={name}
              className={`flex min-h-56 flex-col justify-end p-6 ${ink}`}
              style={{ background: hex }}
            >
              <p className="font-brand text-3xl">{name}</p>
              <p className="mt-1 font-mono text-sm">{hex}</p>
              <p className="mt-2 max-w-xs text-sm">{role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="A letra"
        intro="Federo é uma releitura de uma letra alemã de 1909, com traço que engrossa e afina como o de uma pena. Ela aparece no nome e nos títulos deste site. Dentro dos produtos a interface é Inter, sempre."
      >
        <p className="break-words font-brand text-[clamp(2.5rem,9vw,8rem)] leading-[1.05]" aria-hidden>
          Aa Bb Ff Gg Qq Çç Ãã 1909
        </p>
      </Section>

      <Section
        title="Como a gente escreve"
        intro="Afrodite encanta, mas não enrola. O texto é curto, na ordem em que as coisas acontecem, com as palavras de quem usa."
      >
        <ul className="divide-y divide-border border-border border-y">
          {voice.map(([rule, good, bad]) => (
            <li key={rule} className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-3">
              <p className="font-medium">{rule}</p>
              <p>
                <span className="block text-sm text-success">Assim</span>“{good}”
              </p>
              <p className="text-content-muted">
                <span className="block text-danger text-sm">Assim não</span>“{bad}”
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-content-muted">
          O nome é só Afrodite, sem sigla e sem sobrenome. No código,{' '}
          <code className="text-content text-sm">afrodite</code>, em minúsculas.
        </p>
      </Section>
    </>
  )
}
