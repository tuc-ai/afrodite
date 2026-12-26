import { bust, fullHead, fullShell, HEAD, pearl, smallShell, wave } from './shell.ts'
import { wordmark } from './wordmark.ts'

const NACRE = [255, 243, 236] as const
const CORAL = [255, 147, 140] as const

/** The mix of the web version, already resolved: a file on its own has no CSS variables. */
const petalColor = (angle: number) => {
  const amount = (Math.abs(angle) / 87.5) ** 1.2
  return `#${NACRE.map((channel, index) =>
    Math.round(channel + ((CORAL[index] ?? channel) - channel) * amount)
      .toString(16)
      .padStart(2, '0'),
  ).join('')}`
}

/** Without `ink`, the petals go from mother-of-pearl to coral. */
export const symbolMarkup = ({ ink, small = false }: { ink?: string; small?: boolean } = {}) => {
  const base = ink ?? '#fff3ec'
  const petals = (small ? smallShell : fullShell).map(
    ({ d, angle }) =>
      `<path d="${d}" transform="translate(${HEAD.x} ${HEAD.y}) rotate(${angle})" fill="${ink ?? petalColor(angle)}"/>`,
  )
  const head = small
    ? `<circle cx="${HEAD.x}" cy="${HEAD.y}" r="${pearl}" fill="${base}"/>`
    : `<ellipse cx="${HEAD.x}" cy="${HEAD.y}" rx="${fullHead.rx}" ry="${fullHead.ry}" transform="rotate(${fullHead.tilt} ${HEAD.x} ${HEAD.y})" fill="${base}"/>`
  return `${petals.join('')}${head}<path d="${small ? wave : bust}" fill="${base}"/>`
}

const svg = (width: number, height: number, content: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`

const lockup = (ink?: string) =>
  svg(
    170,
    64,
    `${symbolMarkup({ ink })}<path d="${wordmark.d}" transform="translate(74 19) scale(.44)" fill="${ink ?? '#fff3ec'}"/>`,
  )

const SEA = '#062424'

export const files = {
  'simbolo.svg': svg(64, 64, symbolMarkup()),
  'simbolo-escuro.svg': svg(64, 64, symbolMarkup({ ink: SEA })),
  'simbolo-claro.svg': svg(64, 64, symbolMarkup({ ink: '#ffffff' })),
  'simbolo-pequeno.svg': svg(64, 64, symbolMarkup({ ink: SEA, small: true })),
  'marca.svg': lockup(),
  'marca-escura.svg': lockup(SEA),
  'favicon.svg': svg(
    64,
    64,
    `<rect width="64" height="64" rx="15" fill="${SEA}"/><g transform="translate(6.5 5) scale(.8)">${symbolMarkup({ small: true })}</g>`,
  ),
  'capa.svg': svg(
    1200,
    630,
    [
      '<defs><radialGradient id="g" cx=".7" cy=".95" r=".75"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#0f766e" stop-opacity="0"/></radialGradient></defs>',
      `<rect width="1200" height="630" fill="${SEA}"/><rect width="1200" height="630" fill="url(#g)"/>`,
      `<path d="${wordmark.d}" transform="translate(84 252) scale(2.1)" fill="#fff3ec"/>`,
      `<g transform="translate(590 40) scale(8.7)">${symbolMarkup()}</g>`,
      '<path d="M0 560C160 530 260 590 420 575S700 525 860 548 1080 590 1200 556V630H0Z" fill="#105e59"/>',
      '<path d="M0 600C180 575 300 625 480 612S780 570 930 592 1120 618 1200 600V630H0Z" fill="#fff3ec"/>',
    ].join(''),
  ),
} as const
