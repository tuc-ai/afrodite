/**
 * Marcas (`data-tag`) de cada átomo — o gancho estável para teste e depuração.
 * Classe muda com o design; a marca não.
 */
export const tags = {
  root: 'table:root',

  wrapper: 'table:wrapper',

  scroll: 'table:scroll',

  action: {
    button: {
      root: 'table:action:button:root',
      text: 'table:action:button:text',
    },
    /** Registrada, não emitida: o átomo delega ao `IconButton.Root` (`button:root` vence no DOM). */
    icon: 'table:action:icon',
  },

  header: {
    root: 'table:header:root',
    row: 'table:header:row',
    cell: 'table:header:cell',
    icon: 'table:header:icon',
    sort: 'table:header:sort',
  },

  body: {
    root: 'table:body:root',
    row: 'table:body:row',
    cell: 'table:body:cell',
  },

  footer: {
    root: 'table:footer:root',
    row: 'table:footer:row',
    cell: 'table:footer:cell',
  },

  typography: {
    text: 'table:typography:text',
    heading: 'table:typography:heading',
    label: 'table:typography:label',
  },

  loading: {
    root: 'table:loading:root',
    icon: 'table:loading:icon',
    text: 'table:loading:text',
  },
} as const
