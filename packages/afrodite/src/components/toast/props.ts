/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'toast:root',
  icon: 'toast:icon',
  content: 'toast:content',
  title: 'toast:title',
  message: 'toast:message',
  context: 'toast:context',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  close: 'toast:close',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  action: 'toast:action',
  viewport: 'toast:viewport',
  item: 'toast:item',
} as const
