/**
 * Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração.
 * Registradas, mas não emitidas: os dois átomos delegam a `Button.Root`, cujo
 * `data-tag` (`button:root`) vence no DOM.
 */
export const tags = {
  root: 'icon-button:root',
  expanding: 'icon-button:expanding',
} as const
