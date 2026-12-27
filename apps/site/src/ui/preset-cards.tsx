'use client'

import { Button } from 'afrodite'
import { Check } from 'afrodite/icons'
import { presets } from 'afrodite/tokens'
import { AfroditeSymbol } from '@/brand/symbol'
import { setPreset, usePreset } from '@/theme'

const about: Record<(typeof presets)[number]['name'], string> = {
  ceu: 'Azul, do claro da manhã ao índigo do anoitecer.',
  mar: 'Verde-água, da espuma ao fundo do mar.',
  hera: 'Verde, do broto à folha que cobre o muro.',
}

/** Each card wears its own preset: the shell in the eleven tones, the name in the letter of its titles. */
export const PresetCards = () => {
  const current = usePreset()
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {presets.map(({ name, label }) => (
        <li
          key={name}
          data-preset={name}
          className="flex flex-col overflow-hidden rounded-2xl bg-surface-canvas p-6 text-content-oncanvas lg:p-8"
          style={{
            backgroundImage:
              'radial-gradient(22rem 15rem at 50% 45%, color-mix(in oklab, var(--brand-600) 90%, transparent), transparent 72%)',
          }}
        >
          <AfroditeSymbol tone="scale" className="mx-auto w-full max-w-60" />
          <h2 className="mt-8 font-bold font-display text-4xl">{label}</h2>
          <p className="mt-2 text-content-oncanvas/85">{about[name]}</p>
          <p className="mt-4 font-mono text-content-oncanvas-muted text-sm">afrodite/presets/{name}</p>
          <Button.Root
            onClick={(event) => setPreset(name, event)}
            className="mt-8 self-start bg-brand-400 text-brand-950 hover:bg-brand-300"
          >
            {current.name === name ? (
              <>
                <Check className="size-4" /> Em uso neste site
              </>
            ) : (
              'Usar neste site'
            )}
          </Button.Root>
        </li>
      ))}
    </ul>
  )
}
