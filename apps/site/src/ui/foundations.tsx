'use client'

import { Chip, toast } from 'afrodite'
import {
  auditPreset,
  type ColorToken,
  contrast,
  motion,
  presets,
  semantic,
  steps,
  toHex,
} from 'afrodite/tokens'
import { type CSSProperties, useState } from 'react'
import { useDark, usePreset } from '@/theme'

const useCurrent = () => {
  const name = usePreset()
  return presets.find((preset) => preset.name === name) ?? presets[0]
}

const copy = async (value: string) => {
  try {
    await navigator.clipboard.writeText(value)
    toast({ tone: 'success', message: `${value} copiado` })
  } catch {
    toast({ tone: 'danger', message: 'O navegador não deixou copiar.' })
  }
}

export const BrandRamp = () => {
  const preset = useCurrent()
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl sm:grid-cols-4 lg:grid-cols-11">
      {steps.map((step) => {
        const color = preset.brand[step]
        const hex = toHex(color)
        const white = contrast('oklch(1 0 0)', color) >= 4.5
        return (
          <li key={step}>
            <button
              type="button"
              onClick={() => copy(hex)}
              className={`flex h-24 w-full flex-col justify-between p-3 text-left text-sm focus-visible:[outline-offset:-4px] lg:h-56 ${white ? 'text-white [--focus:white]' : 'text-black [--focus:black]'}`}
              style={{ background: `var(--brand-${step})` }}
            >
              <span className="font-medium">{step}</span>
              <span className="font-mono text-xs">{hex}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

const roles: readonly { title: string; tokens: readonly (readonly [ColorToken, string])[] }[] = [
  {
    title: 'Superfícies',
    tokens: [
      ['surface', 'Fundo da página'],
      ['surface-raised', 'Bloco um passo acima do fundo'],
      ['surface-sunken', 'Bloco um passo abaixo: trilho, área neutra'],
      ['surface-hover', 'Linha ou item sob o mouse'],
      ['surface-card', 'Cartão'],
      ['surface-overlay', 'Menu, popover e modal'],
      ['surface-canvas', 'Superfície de marca, escura nos dois temas'],
    ],
  },
  {
    title: 'Conteúdo',
    tokens: [
      ['content', 'Texto principal'],
      ['content-muted', 'Texto de apoio'],
      ['content-subtle', 'Legenda e dica'],
      ['content-onaccent', 'Texto sobre a cor de ação'],
      ['border', 'Divisão'],
      ['border-strong', 'Contorno de campo e botão'],
    ],
  },
  {
    title: 'Ação e aviso',
    tokens: [
      ['accent', 'O que se clica'],
      ['accent-hover', 'O mesmo, sob o mouse'],
      ['accent-subtle', 'O que está selecionado'],
      ['focus', 'Anel de foco do teclado'],
      ['success', 'Deu certo'],
      ['info', 'Bom saber'],
      ['warning', 'Precisa de atenção'],
      ['danger', 'Deu errado ou não tem volta'],
    ],
  },
]

export const SemanticColors = () => {
  const colors = semantic(useCurrent(), useDark() ? 'dark' : 'light')
  return (
    <div className="grid gap-x-12 gap-y-12 lg:grid-cols-3">
      {roles.map(({ title, tokens }) => (
        <section key={title}>
          <h3 className="mb-3 font-medium">{title}</h3>
          <ul className="divide-y divide-border border-border border-y">
            {tokens.map(([token, role]) => (
              <li key={token} className="flex items-center gap-4 py-3">
                <span
                  aria-hidden
                  className="size-10 shrink-0 rounded-full border border-border-strong/60"
                  style={{ background: `var(--${token})` }}
                />
                <span className="min-w-0">
                  <code className="block text-sm">{token}</code>
                  <span className="block text-content-muted text-sm">{role}</span>
                </span>
                <span className="ml-auto font-mono text-content-subtle text-xs">{toHex(colors[token])}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export const ContrastReport = () => {
  const preset = useCurrent()
  const results = auditPreset(preset)
  const failed = results.filter(({ ok }) => !ok).length
  const lowest = results.filter(({ minimum }) => minimum === 4.5).toSorted((a, b) => a.ratio - b.ratio)
  const number = (value: number) =>
    value.toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <div>
        <p className="font-brand text-8xl leading-none">{results.length}</p>
        <p className="mt-3 max-w-xs text-content-muted">
          pares de texto e fundo medidos no preset {preset.label}, no claro e no escuro.{' '}
          {failed === 0 ? 'Todos passam no WCAG AA.' : `${failed} não passam.`}
        </p>
      </div>
      <div>
        <p className="mb-3 font-medium">Os mais apertados</p>
        <ul className="divide-y divide-border border-border border-y">
          {lowest.slice(0, 6).map(({ mode, ink, ground, ratio, ok }) => (
            <li
              key={mode + ink + ground}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 text-sm"
            >
              <code>
                {ink} / {ground}
              </code>
              <span className="text-content-subtle">{mode === 'light' ? 'claro' : 'escuro'}</span>
              <span className="ml-auto tabular-nums">{number(ratio)}:1</span>
              <Chip.Root variant={ok ? 'success' : 'danger'}>{ok ? 'Passa' : 'Falha'}</Chip.Root>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const speeds = [
  ['fast', 'Entrar e sair: menu, dica, cor sob o mouse'],
  ['base', 'Trocar de estado: aba, botão ligado'],
  ['slow', 'Atravessar a tela: painel, modal, aviso'],
] as const

/** Press and watch: the three speeds leave together. */
export const MotionDemo = () => {
  const [forward, setForward] = useState(false)
  return (
    <div>
      <button
        type="button"
        onClick={() => setForward(!forward)}
        className="min-h-11 rounded-md border border-border-strong px-4 text-sm hover:bg-surface-hover"
      >
        {forward ? 'Voltar' : 'Mover'}
      </button>
      <ul className="mt-6 grid gap-6">
        {speeds.map(([name, role]) => (
          <li key={name}>
            <p className="mb-2 flex flex-wrap gap-x-3 text-sm">
              <code>{name}</code>
              <span className="tabular-nums">{motion[name]} ms</span>
              <span className="text-content-muted">{role}</span>
            </p>
            <div className="h-12 rounded-full bg-surface-sunken p-1.5">
              <div
                className="h-full w-full motion-reduce:transition-none"
                style={
                  {
                    transform: `translateX(${forward ? 'calc(100% - 2.25rem)' : '0'})`,
                    transition: `transform ${motion[name]}ms var(--ease-in-out)`,
                  } as CSSProperties
                }
              >
                <span className="block size-9 rounded-full bg-accent" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
