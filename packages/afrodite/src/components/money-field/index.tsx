import { MoneyFieldField } from './atoms/field/field.tsx'

export const MoneyField = {
  Field: MoneyFieldField,
}

export type { MoneyFieldFieldProps } from './atoms/field/field.tsx'
export { decimalToDigits, digitsToDecimal, formatMoneyInput } from './money-field.mask.ts'
