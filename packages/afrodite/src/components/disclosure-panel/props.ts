/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'disclosure-panel:root',
  content: 'disclosure-panel:content',
  /** Delegada: o DOM mostra a tag do `Button.Root` (via `IconButton.Expanding`). */
  toggle: 'disclosure-panel:toggle',
} as const
