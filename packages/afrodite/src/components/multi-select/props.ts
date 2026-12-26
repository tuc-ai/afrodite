/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'multi-select:root',
  label: 'multi-select:label',
  trigger: 'multi-select:trigger',
  /** Overflow chip (`+N`) of `Trigger chips`. */
  more: 'multi-select:more',
  /** Delegada ao `Popover.Anchored` (que emite a própria tag) — registrada para documentar a parte. */
  panel: 'multi-select:panel',
  search: 'multi-select:search',
  list: 'multi-select:list',
  option: 'multi-select:option',
  footer: 'multi-select:footer',
  clear: 'multi-select:clear',
} as const
