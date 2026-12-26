/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'combobox:root',
  label: 'combobox:label',
  input: 'combobox:input',
  trigger: 'combobox:trigger',
  search: 'combobox:search',
  tag: 'combobox:tag',
  /** Delegada ao `Popover.Anchored` (que emite a própria tag) — registrada para documentar a parte. */
  list: 'combobox:list',
  option: 'combobox:option',
  status: 'combobox:status',
  footer: 'combobox:footer',
  hint: 'combobox:hint',
  error: 'combobox:error',
} as const
