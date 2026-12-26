'use client'

import { type CSSProperties, useState } from 'react'
import { ProductScreen } from './product-screen'

/** The same screen twice, one over the other: the slider only decides where one preset ends and the other begins. */
export const Girdle = () => {
  const [cut, setCut] = useState(52)
  return (
    <div
      className="relative h-[41rem] max-md:h-[34rem] overflow-hidden rounded-2xl border border-border shadow-floating"
      style={{ '--cut': `${cut}%` } as CSSProperties}
    >
      {(['social-app', 'trashout'] as const).map((preset) => (
        <div
          key={preset}
          inert
          data-preset={preset}
          className={`absolute inset-0 font-sans ${preset === 'trashout' ? '[clip-path:inset(0_0_0_var(--cut))]' : ''}`}
        >
          <div className="h-full min-w-[66rem]">
            <ProductScreen />
          </div>
        </div>
      ))}
      <span className="absolute bottom-4 left-4 rounded-full bg-surface-canvas px-3 py-1.5 text-content-oncanvas text-sm">
        Social App
      </span>
      <span className="absolute right-4 bottom-4 rounded-full bg-surface-canvas px-3 py-1.5 text-content-oncanvas text-sm">
        Trashout
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={cut}
        onChange={(event) => setCut(event.currentTarget.valueAsNumber)}
        aria-label="Onde termina o preset Social App e começa o Trashout"
        aria-valuetext={`${cut}% Social App, ${100 - cut}% Trashout`}
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[var(--cut)] w-0.5 -translate-x-1/2 bg-coral peer-focus-visible:w-1"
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
  )
}
