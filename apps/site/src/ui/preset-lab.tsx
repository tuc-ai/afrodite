'use client'

import { Chip } from 'afrodite'
import { auditPreset, type Preset, type Ramp, semantic, socialApp, steps, toHex } from 'afrodite/tokens'
import { type CSSProperties, useState } from 'react'
import { useDark } from '@/theme'
import { ProductScreen } from './product-screen'

const turn = (color: string, hue: number) =>
  color.replace(/^(oklch\(\S+ \S+) [\d.]+/, `$1 ${hue}`) as Preset['canvas']

/** The scale of Social App with another hue: lightness, which is what makes the contrast, stays where it was. */
const presetOf = (hue: number): Preset => ({
  ...socialApp,
  name: 'novo-produto',
  label: 'Novo produto',
  brand: Object.fromEntries(steps.map((step) => [step, turn(socialApp.brand[step], hue)])) as Ramp,
  hue,
  canvas: turn(socialApp.canvas, hue),
  accentSubtleDark: turn(socialApp.accentSubtleDark, hue),
  chart: {
    light: [
      turn(socialApp.chart.light[0], hue),
      ...socialApp.chart.light.slice(1),
    ] as unknown as Preset['chart']['light'],
    dark: [
      turn(socialApp.chart.dark[0], hue),
      ...socialApp.chart.dark.slice(1),
    ] as unknown as Preset['chart']['dark'],
  },
})

/** Turn one number and the whole product changes clothes, with the contrast measured on every step. */
export const PresetLab = () => {
  const [hue, setHue] = useState(320)
  const dark = useDark()
  const preset = presetOf(hue)
  const failures = auditPreset(preset).filter(({ ok }) => !ok)
  const variables = Object.fromEntries([
    ...Object.entries(semantic(preset, dark ? 'dark' : 'light')).map(([token, color]) => [
      `--${token}`,
      color,
    ]),
    ...steps.map((step) => [`--brand-${step}`, preset.brand[step]]),
  ]) as CSSProperties
  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-10 gap-y-5">
        <label className="grid min-w-64 flex-1 gap-3">
          <span className="flex justify-between text-sm">
            <span className="font-medium">Matiz da marca</span>
            <span className="tabular-nums">{hue}°</span>
          </span>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(event) => setHue(event.currentTarget.valueAsNumber)}
            className="h-11 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-9 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-9 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-overlay"
            style={{
              background: `linear-gradient(to right, ${Array.from({ length: 13 }, (_, index) => `oklch(0.62 0.13 ${index * 30})`).join(',')})`,
            }}
          />
        </label>
        <p role="status" className="flex min-h-11 items-center gap-3 text-sm">
          <Chip.Root variant={failures.length ? 'danger' : 'success'}>
            {failures.length ? 'Não passa' : 'Passa no AA'}
          </Chip.Root>
          {failures.length
            ? `${failures.length} ${failures.length === 1 ? 'par ficou' : 'pares ficaram'} abaixo do contraste mínimo`
            : 'Todos os pares de texto e fundo'}
        </p>
      </div>
      <ul className="mt-6 grid grid-cols-11 overflow-hidden rounded-xl" aria-label="Tons gerados">
        {steps.map((step) => (
          <li
            key={step}
            className="h-14"
            style={{ background: preset.brand[step] }}
            title={`${step} ${toHex(preset.brand[step])}`}
          />
        ))}
      </ul>
      <div
        inert
        style={variables}
        className="mt-6 h-[41rem] overflow-hidden rounded-2xl border border-border text-content shadow-floating max-md:h-[34rem]"
      >
        <div className="h-full min-w-[66rem]">
          <ProductScreen />
        </div>
      </div>
    </div>
  )
}
