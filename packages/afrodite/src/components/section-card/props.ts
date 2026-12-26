/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'section-card:root',
  header: 'section-card:header',
  heading: 'section-card:heading',
  title: 'section-card:title',
  description: 'section-card:description',
  actions: 'section-card:actions',
  definition: {
    list: 'section-card:definition:list',
    item: 'section-card:definition:item',
    term: 'section-card:definition:term',
    value: 'section-card:definition:value',
  },
} as const
