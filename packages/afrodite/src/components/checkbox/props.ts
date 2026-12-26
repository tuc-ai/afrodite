/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'checkbox:root',
  indicator: {
    root: 'checkbox:indicator',
    box: 'checkbox:indicator:box',
  },
  content: 'checkbox:content',
  label: 'checkbox:label',
  description: 'checkbox:description',
} as const
