/** Shared SVG chart geometry (angles in degrees; 0° = top, clockwise). */

export type Point = { x: number; y: number }

/** Decimal places of polar coordinates — 0.001 viewBox units, far below a pixel. */
const COORD_PRECISION = 1000

function roundCoord(value: number): number {
  return Math.round(value * COORD_PRECISION) / COORD_PRECISION
}

export function polarPoint(cx: number, cy: number, radius: number, angleDeg: number): Point {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: roundCoord(cx + radius * Math.cos(rad)), y: roundCoord(cy + radius * Math.sin(rad)) }
}

export function arcPath(cx: number, cy: number, radius: number, startDeg: number, endDeg: number): string {
  const start = polarPoint(cx, cy, radius, startDeg)
  const end = polarPoint(cx, cy, radius, endDeg)
  const largeArc = endDeg - startDeg > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

export function wedgePath(cx: number, cy: number, radius: number, startDeg: number, endDeg: number): string {
  const start = polarPoint(cx, cy, radius, startDeg)
  const end = polarPoint(cx, cy, radius, endDeg)
  const largeArc = endDeg - startDeg > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`
}

/**
 * Bézier segments of a **monotonic** curve (Fritsch–Carlson, the same as d3's
 * `curveMonotoneX`) — one `C` per neighboring pair, without the `M`.
 *
 * Not Catmull-Rom on purpose: that spline overshoots and draws valleys and
 * peaks the data does not have — on an area chart that lies about the number.
 * The monotonic curve never leaves the interval between two neighboring points.
 *
 * Requires `x` strictly increasing **or** strictly decreasing (the inverted
 * base of a stacked area uses the second case).
 */
export function smoothSegments(points: Point[]): string[] {
  const count = points.length
  if (count < 2) return []

  const slopes: number[] = []
  for (let index = 0; index < count - 1; index += 1) {
    const from = points[index]
    const to = points[index + 1]
    if (!from || !to) return []
    const dx = to.x - from.x
    slopes.push(dx === 0 ? 0 : (to.y - from.y) / dx)
  }

  // Tangent at each point: mean of the neighboring slopes; zero at a peak or valley.
  const tangents: number[] = points.map((_, index) => {
    const before = slopes[index - 1]
    const after = slopes[index]
    if (before === undefined) return after ?? 0
    if (after === undefined) return before
    return before * after <= 0 ? 0 : (before + after) / 2
  })

  // Fritsch–Carlson: clamp the tangents so the segment does not pass the endpoints.
  for (let index = 0; index < count - 1; index += 1) {
    const slope = slopes[index] ?? 0
    if (slope === 0) {
      tangents[index] = 0
      tangents[index + 1] = 0
      continue
    }
    const a = (tangents[index] ?? 0) / slope
    const b = (tangents[index + 1] ?? 0) / slope
    const norm = a * a + b * b
    if (norm > 9) {
      const scale = 3 / Math.sqrt(norm)
      tangents[index] = scale * a * slope
      tangents[index + 1] = scale * b * slope
    }
  }

  const segments: string[] = []
  for (let index = 0; index < count - 1; index += 1) {
    const from = points[index]
    const to = points[index + 1]
    if (!from || !to) continue
    const third = (to.x - from.x) / 3
    const c1y = from.y + (tangents[index] ?? 0) * third
    const c2y = to.y - (tangents[index + 1] ?? 0) * third
    segments.push(`C ${from.x + third} ${c1y}, ${to.x - third} ${c2y}, ${to.x} ${to.y}`)
  }
  return segments
}

/** Straight `L` segments between neighbors, without the `M` — the pair of `smoothSegments`. */
export function lineSegments(points: Point[]): string[] {
  return points.slice(1).map((point) => `L ${point.x} ${point.y}`)
}

export function smoothPath(points: Point[]): string {
  const [first] = points
  if (!first) return ''
  return [`M ${first.x} ${first.y}`, ...smoothSegments(points)].join(' ')
}

export function linePath(points: Point[]): string {
  if (points.length === 0) return ''
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
}
