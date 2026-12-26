/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'date-picker:root',
  label: 'date-picker:label',
  trigger: 'date-picker:trigger',
  nav: {
    root: 'date-picker:nav:root',
    previous: 'date-picker:nav:previous',
    next: 'date-picker:nav:next',
    months: 'date-picker:nav:months',
  },
  months: 'date-picker:months',
  month: 'date-picker:month',
  time: 'date-picker:time',
  footer: 'date-picker:footer',
  clear: 'date-picker:clear',
  apply: 'date-picker:apply',
} as const
