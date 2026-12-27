'use client'

import { presets } from 'afrodite/tokens'
import { useState } from 'react'
import { ProductScreen } from './product-screen'

const even = presets.slice(1).map((_, index) => Math.round(((index + 1) * 100) / presets.length))

/** The same screen once per preset, one over the other: a cut only decides where one ends and the next begins. */
export const Girdle = () => {
  const [cuts, setCuts] = useState(even)
  // A cut pushes the ones it meets: none crosses another, and none gets stuck under another.
  const move = (moved: number, to: number) =>
    setCuts(
      cuts.map((cut, index) => {
        if (index === moved) return to
        return index < moved ? Math.min(cut, to) : Math.max(cut, to)
      }),
    )
  const shares = presets.map(
    ({ label }, index) => `${label} ${(cuts[index] ?? 100) - (cuts[index - 1] ?? 0)}%`,
  )
  return (
    <div className="relative h-[41rem] max-md:h-[34rem] overflow-hidden rounded-2xl border border-border shadow-floating">
      {presets.map(({ name, label }, index) => {
        const start = `${cuts[index - 1] ?? 0}%`
        return (
          <div
            key={name}
            inert
            data-preset={name}
            className="absolute inset-0 font-sans"
            style={{ clipPath: `inset(0 0 0 ${start})` }}
          >
            <div className="h-full min-w-[66rem]">
              <ProductScreen />
            </div>
            <span
              className="absolute bottom-4 ml-4 rounded-full bg-surface-canvas px-3 py-1.5 text-content-oncanvas text-sm"
              style={{ left: start }}
            >
              {label}
            </span>
          </div>
        )
      })}
      {cuts.map((cut, index) => (
        <div key={presets[index]?.name} className="contents">
          {/* Only the thumb takes the pointer, so one range does not cover the other. Half a thumb wider on each side,
              its center falls on the cut. */}
          <input
            type="range"
            min={0}
            max={100}
            value={cut}
            onChange={(event) => move(index, event.currentTarget.valueAsNumber)}
            aria-label={`Onde termina o preset ${presets[index]?.label} e começa o ${presets[index + 1]?.label}`}
            aria-valuetext={shares.join(', ')}
            className="peer pointer-events-none absolute inset-y-0 -left-7 z-10 h-full w-[calc(100%+3.5rem)] touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-[41rem] [&::-moz-range-thumb]:w-14 [&::-moz-range-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-[41rem] [&::-webkit-slider-thumb]:w-14 [&::-webkit-slider-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:appearance-none"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-coral peer-focus-visible:w-1"
            style={{ left: `${cut}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-nacre text-[#2b0f0d] shadow-overlay">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M9 6 3 12l6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}
