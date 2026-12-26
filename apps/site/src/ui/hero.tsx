'use client'

import { Button } from 'afrodite'
import { presets, steps, toHex } from 'afrodite/tokens'
import Link from 'next/link'
import { type CSSProperties, useState } from 'react'
import { bust, fullHead, fullShell, HEAD } from '@/brand/shell'
import { usePreset } from '@/theme'
import { Wave } from './sea'

/** [left %, size px, seconds, delay]: drawn by hand, so the foam is the same on the server and in the browser. */
const foam = [
  [4, 9, 11, 0],
  [11, 5, 8, 3.1],
  [19, 13, 13, 5.4],
  [27, 6, 9, 1.6],
  [38, 8, 12, 7.2],
  [46, 4, 8, 4.3],
  [55, 11, 12, 2.2],
  [63, 6, 9, 6.1],
  [72, 14, 14, 0.8],
  [81, 5, 8, 3.7],
  [88, 9, 11, 5.9],
  [95, 6, 10, 2.7],
] as const

const HeroShell = () => {
  const name = usePreset()
  const [lifted, setLifted] = useState<number | null>(null)
  const preset = presets.find((item) => item.name === name) ?? presets[0]
  const step = lifted === null ? undefined : steps[lifted]
  return (
    <div className="relative mx-auto w-full max-w-[44rem]">
      <svg
        viewBox="-8 -1 80 65"
        className="block w-full overflow-visible"
        role="img"
        aria-label="Afrodite dentro da concha: onze pétalas, uma para cada tom da cor da marca, e os ombros que viram mar"
        onPointerLeave={() => setLifted(null)}
      >
        <defs>
          <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--nacre)" />
            <stop offset="1" stopColor="var(--coral)" />
          </linearGradient>
        </defs>
        <g transform={`translate(${HEAD.x} ${HEAD.y})`}>
          {fullShell.map(({ d, angle, reach }, index) => (
            <g
              key={angle}
              className="petal"
              data-lifted={lifted === index || undefined}
              style={{ '--angle': `${angle}deg`, '--order': Math.abs(index - 5) } as CSSProperties}
              onPointerEnter={() => setLifted(index)}
            >
              <path d={d} fill={`var(--brand-${steps[index]})`} />
              <path
                d={`M0 ${-(reach - 5)}V-12.5`}
                stroke={index < 5 ? 'var(--brand-700)' : 'var(--brand-300)'}
                strokeOpacity=".28"
                strokeWidth=".22"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        <g className="emerge" pointerEvents="none">
          <ellipse
            cx={HEAD.x}
            cy={HEAD.y}
            rx={fullHead.rx}
            ry={fullHead.ry}
            transform={`rotate(${fullHead.tilt} ${HEAD.x} ${HEAD.y})`}
            fill="var(--nacre)"
          />
          <path d={bust} fill="url(#skin)" />
        </g>
      </svg>
      <p
        aria-hidden
        className="absolute inset-x-0 top-0 flex -translate-y-full justify-center pb-3 font-mono text-content-oncanvas text-sm transition-opacity duration-200 max-lg:hidden"
        style={{ opacity: step ? 1 : 0 }}
      >
        {`brand-${step ?? 500}  ${toHex(preset.brand[step ?? 500])}`}
      </p>
    </div>
  )
}

export const Hero = () => (
  <section className="relative isolate overflow-hidden bg-surface-canvas text-content-oncanvas [--focus:var(--nacre)]">
    {/* Light over the horizon: it is what keeps the darkest petals visible. */}
    <div
      aria-hidden
      className="absolute inset-0 -z-10 [--sun-x:50%] lg:[--sun-x:calc(50%+min(20rem,24vw))]"
      style={{
        background:
          'radial-gradient(min(70rem, 110vw) 44rem at var(--sun-x) 82%, color-mix(in oklab, var(--brand-600) 85%, transparent), transparent 72%)',
      }}
    />
    <div className="band grid min-h-[calc(100svh-4rem)] items-end gap-x-10 pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-16">
      <div
        className="arrive relative z-10 self-center lg:pb-40"
        style={{ '--delay': '120ms' } as CSSProperties}
      >
        <h1 className="title-xl lg:whitespace-nowrap">
          A forma fica.
          <br />O encanto muda.
        </h1>
        <p className="lead mt-7 max-w-[34rem] text-content-oncanvas/85">
          Afrodite é o design system do Social App e do Trashout. Componentes, medidas e regras são os mesmos
          na web e no app. Cada produto entra só com o próprio tema.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button.Root asChild size="lg" className="bg-nacre text-[#2b0f0d] hover:bg-white">
            <Link href="/comecar/">Começar</Link>
          </Button.Root>
          <Button.Root
            asChild
            size="lg"
            appearance="outline"
            className="border-content-oncanvas/40 text-content-oncanvas hover:bg-content-oncanvas/10"
          >
            <Link href="/componentes/">Ver componentes</Link>
          </Button.Root>
        </div>
      </div>
      <div className="relative -mx-[8vw] translate-y-2 pb-10 max-lg:mt-10 lg:-mr-28 lg:-ml-20 lg:pb-14">
        <HeroShell />
      </div>
    </div>
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-visible sm:h-40"
    >
      {foam.map(([left, size, period, delay]) => (
        <span
          key={left}
          className="foam absolute bottom-12 rounded-full border border-nacre/70"
          style={
            {
              left: `${left}%`,
              width: size,
              height: size,
              '--period': `${period}s`,
              '--delay': `${delay}s`,
            } as CSSProperties
          }
        />
      ))}
      <Wave height={66} lift={42} fill="var(--brand-700)" period={44} className="opacity-90" />
      <Wave height={100} lift={46} fill="var(--brand-900)" period={32} reverse />
      <Wave height={146} lift={36} fill="var(--surface)" period={24} />
    </div>
  </section>
)
