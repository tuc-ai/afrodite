/** Casas decimais da moeda no locale (BRL 2, JPY 0). */
export function currencyDigits(currency: string, locale: string): number {
  try {
    return (
      new Intl.NumberFormat(locale, { style: 'currency', currency }).resolvedOptions()
        .maximumFractionDigits ?? 2
    )
  } catch {
    return 2
  }
}

/** Só os dígitos do que foi digitado/colado, sem zeros à esquerda (até 13 dígitos). */
export function moneyDigits(raw: string): string {
  return raw.replace(/\D/g, '').replace(/^0+/, '').slice(0, 13)
}

/** Dígitos → string decimal (`"12990"`, 2 casas → `"129.90"`); vazio → `""`. */
export function digitsToDecimal(digits: string, fraction: number): string {
  if (!digits) return ''
  if (fraction === 0) return digits
  const padded = digits.padStart(fraction + 1, '0')
  return `${padded.slice(0, -fraction)}.${padded.slice(-fraction)}`
}

/** String decimal → dígitos da máscara (`"89.9"` → `"8990"`); inválida → `""`. */
export function decimalToDigits(value: string, fraction: number): string {
  const match = /^(\d+)(?:\.(\d*))?$/.exec(value.trim())
  if (!match) return ''
  const [, int = '', frac = ''] = match
  return moneyDigits(`${int}${frac.padEnd(fraction, '0').slice(0, fraction)}`)
}

/** String decimal → texto do campo, na moeda e no locale (`"129.90"` → `R$ 129,90`); vazio → `""`. */
export function formatMoneyInput(value: string, currency: string, locale: string): string {
  if (!value) return ''
  const amount = Number(value)
  if (!Number.isFinite(amount)) return ''
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
  } catch {
    return value
  }
}
