import { version } from 'afrodite/package.json'

export const VERSION = version
export const REPOSITORY = 'https://github.com/tuc-ai/afrodite'
/** npm already has an unrelated package with this name, so ours is installed from the release of the repository. */
export const INSTALL = `pnpm add ${REPOSITORY}/releases/download/v${version}/afrodite-${version}.tgz`

export const pages = [
  ['/marca/', 'Marca'],
  ['/fundamentos/', 'Fundamentos'],
  ['/componentes/', 'Componentes'],
  ['/icones/', 'Ícones'],
  ['/presets/', 'Presets'],
  ['/comecar/', 'Começar'],
] as const
