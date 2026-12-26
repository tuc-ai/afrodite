/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  dialog: {
    overlay: 'modal:dialog:overlay',
    content: 'modal:dialog:content',
    header: 'modal:dialog:header',
    title: 'modal:dialog:title',
    description: 'modal:dialog:description',
    close: 'modal:dialog:close',
    body: 'modal:dialog:body',
    footer: 'modal:dialog:footer',
  },
  detail: {
    root: 'modal:detail:root',
    header: 'modal:detail:header',
    body: 'modal:detail:body',
    card: 'modal:detail:card',
    container: 'modal:detail:container',
    field: 'modal:detail:field',
    grid: 'modal:detail:grid',
  },
} as const
