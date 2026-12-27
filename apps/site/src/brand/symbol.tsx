import { steps } from 'afrodite/tokens'
import type { FC, SVGProps } from 'react'
import { bust, fullHead, fullShell, HEAD, pearl, smallShell, wave } from './shell.ts'

const petalFill = (angle: number) =>
  `color-mix(in oklab, var(--nacre), var(--coral) ${Math.round((Math.abs(angle) / 87.5) ** 1.2 * 100)}%)`

export type SymbolProps = SVGProps<SVGSVGElement> & {
  /** `mono` takes the color of the text; `nacre` is for the dark sea; in `scale` each petal is a tone of the preset. */
  tone?: 'mono' | 'nacre' | 'scale'
  /** Five petals, for less than 32px. */
  small?: boolean
}

export const AfroditeSymbol: FC<SymbolProps> = ({ tone = 'mono', small = false, ...rest }) => (
  <svg
    viewBox="0 0 64 64"
    fill={tone === 'mono' ? 'currentColor' : 'var(--nacre)'}
    aria-hidden="true"
    {...rest}
  >
    {(small ? smallShell : fullShell).map(({ d, angle }, index) => (
      <path
        key={angle}
        d={d}
        transform={`translate(${HEAD.x} ${HEAD.y}) rotate(${angle})`}
        fill={{ mono: undefined, nacre: petalFill(angle), scale: `var(--brand-${steps[index]})` }[tone]}
      />
    ))}
    {small ? (
      <circle cx={HEAD.x} cy={HEAD.y} r={pearl} />
    ) : (
      <ellipse
        cx={HEAD.x}
        cy={HEAD.y}
        rx={fullHead.rx}
        ry={fullHead.ry}
        transform={`rotate(${fullHead.tilt} ${HEAD.x} ${HEAD.y})`}
      />
    )}
    <path d={small ? wave : bust} />
  </svg>
)
