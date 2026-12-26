/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  overlay: 'alert-dialog:overlay',
  content: 'alert-dialog:content',
  header: 'alert-dialog:header',
  icon: 'alert-dialog:icon',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  close: 'alert-dialog:close',
  title: 'alert-dialog:title',
  description: 'alert-dialog:description',
  detail: 'alert-dialog:detail',
  error: 'alert-dialog:error',
  footer: 'alert-dialog:footer',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  cancel: 'alert-dialog:cancel',
  /** Delegada: o DOM mostra a tag do `Button.Root`. */
  confirm: 'alert-dialog:confirm',
} as const
