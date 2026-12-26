import type { CSSProperties } from 'react'

/** [x, y, radius, what it holds]. Packed by hand on a 640x460 board: every bubble is a real token. */
const bubbles: readonly (readonly [number, number, number, string])[] = [
  [168, 178, 92, 'brand-700'],
  [330, 118, 72, 'brand-400'],
  [312, 288, 98, 'text'],
  [474, 206, 82, 'brand-200'],
  [474, 366, 66, 'radius'],
  [142, 346, 74, 'space'],
  [590, 118, 44, 'success'],
  [586, 300, 42, 'warning'],
  [60, 86, 40, 'brand-300'],
  [446, 72, 36, 'brand-600'],
  [214, 56, 32, 'chart-2'],
  [48, 252, 34, 'danger'],
  [234, 420, 36, 'info'],
  [376, 418, 30, 'brand-500'],
  [590, 214, 26, 'chart-3'],
  [48, 420, 24, 'brand-100'],
  [566, 408, 28, 'brand-800'],
  [530, 40, 22, 'brand-950'],
]

const inside: Record<string, React.ReactNode> = {
  text: (
    <text textAnchor="middle" y="24" className="fill-content font-semibold text-[72px]">
      Aa
    </text>
  ),
  radius: (
    <path
      d="M-24 26V-2A24 24 0 0 1 0 -26H26"
      className="fill-none stroke-accent"
      strokeWidth="5"
      strokeLinecap="round"
    />
  ),
  space: (
    <g className="stroke-accent" strokeWidth="4" strokeLinecap="round">
      <path d="M-34 -14V14M34 -14V14M-34 0H34" />
      <text textAnchor="middle" y="-14" className="fill-content stroke-none text-[20px] tabular-nums">
        16
      </text>
    </g>
  ),
}

export const FoamField = () => (
  <svg
    viewBox="0 0 640 460"
    className="w-full overflow-visible"
    role="img"
    aria-label="Bolhas de espuma. Dentro de cada uma, um token: tons da marca, letra, canto e espaço"
  >
    {bubbles.map(([x, y, radius, token], index) => (
      <g key={token} transform={`translate(${x} ${y})`}>
        <g
          className="bob"
          style={
            {
              '--period': `${6 + (index % 5)}s`,
              '--delay': `${-index * 0.7}s`,
              '--bob': `${index % 2 ? 7 : -8}px`,
            } as CSSProperties
          }
        >
          <circle
            r={radius}
            fill={token in inside ? 'var(--surface-raised)' : `var(--${token})`}
            stroke={token in inside ? 'var(--border-strong)' : 'none'}
          />
          {/* The light of the foam, always from the same side. */}
          <path
            d={`M${-radius * 0.62} ${-radius * 0.34}A${radius * 0.72} ${radius * 0.72} 0 0 1 ${-radius * 0.2} ${-radius * 0.68}`}
            fill="none"
            stroke={token in inside ? 'var(--border-strong)' : 'white'}
            strokeOpacity={token in inside ? 1 : 0.55}
            strokeWidth={Math.max(2, radius * 0.06)}
            strokeLinecap="round"
          />
          {inside[token]}
        </g>
      </g>
    ))}
  </svg>
)
