/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'drawer:root',
  scrim: 'drawer:scrim',
  panel: 'drawer:panel',
  header: 'drawer:header',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  back: 'drawer:back',
  heading: 'drawer:heading',
  titleRow: 'drawer:title-row',
  title: 'drawer:title',
  action: 'drawer:action',
  subtitle: 'drawer:subtitle',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  close: 'drawer:close',
  body: 'drawer:body',
  footer: 'drawer:footer',
} as const
