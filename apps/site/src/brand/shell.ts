/**
 * The drawing of the symbol, on a 64x64 grid. Eleven petals because the brand scale has eleven steps (50 to 950); they
 * open around the head of the goddess, and her shoulders become the sea.
 */
export const HEAD = { x: 32, y: 38.5 } as const

const round = (value: number) => +value.toFixed(2)

type ShellOptions = {
  petals: number
  /** Degrees between one petal and the next. */
  step: number
  /** Distance from the head to the tip: the middle petal and the ones on the edge. */
  tip: readonly [middle: number, edge: number]
  /** Distance from the head to the start of the petal. */
  base: number
  gap: number
}

export type Petal = { d: string; angle: number; reach: number }

export const shell = ({ petals, step, tip, base, gap }: ShellOptions): Petal[] => {
  const half = (petals - 1) / 2
  // Each petal is two circles and the lines that touch both. The lines run along the wedge, so the gap never varies.
  const tilt = (step * Math.PI) / 360
  const [sin, cos] = [Math.sin(tilt), Math.cos(tilt)]
  const narrow = base * sin - gap / 2
  return Array.from({ length: petals }, (_, index) => {
    const offset = index - half
    const reach = tip[0] - (tip[0] - tip[1]) * (Math.abs(offset) / half) ** 2
    const wide = (reach * sin - gap / 2) / (1 + sin)
    const point = (side: 1 | -1, radius: number, distance: number) =>
      `${round(side * radius * cos)} ${round(radius * sin - distance)}`
    const top = reach - wide
    return {
      angle: round(offset * step),
      reach: round(reach),
      d: [
        `M${point(-1, narrow, base)}`,
        `L${point(-1, wide, top)}`,
        `A${round(wide)} ${round(wide)} 0 1 1 ${point(1, wide, top)}`,
        `L${point(1, narrow, base)}`,
        `A${round(narrow)} ${round(narrow)} 0 0 1 ${point(-1, narrow, base)}Z`,
      ].join(''),
    }
  })
}

/** From 32px up. */
export const fullShell = shell({ petals: 11, step: 17.5, tip: [36.5, 28], base: 9.6, gap: 1.15 })
export const fullHead = { rx: 5.2, ry: 6.6, tilt: 9 } as const
export const bust =
  'M29.2 46.4C30.7 47.5 32.8 47.6 34.3 46.7C34.1 50.5 35.3 52.5 39.5 53.6C46.5 55.4 51.5 56.4 57.5 61.4C50.5 59.3 45.5 59.4 40.5 60.7C33 62.8 20.5 63.5 6.5 61.4C11 56.8 17 55.2 23.3 53.7C28 52.5 29.5 50.7 29.2 46.4Z'

/** Under 32px: five petals, a pearl and a wave survive where eleven petals blur. */
export const smallShell = shell({ petals: 5, step: 38, tip: [36, 29.5], base: 9.8, gap: 3 })
export const pearl = 6.6
export const wave =
  'M6 56.5C11 55 15 50.5 20.5 50.5S27.5 54.5 32 54.5 38 50.5 43.5 50.5 53 55 58 56.5C54 62 48.5 63 43.5 61.8S36 59.6 32 59.6 25.5 60.6 20.5 61.8 10 62 6 56.5Z'
