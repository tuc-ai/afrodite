import { OtpInputDigit } from './atoms/digit/digit.tsx'
import { OtpInputRoot } from './atoms/root/root.tsx'

/**
 * Código de uso único segmentado: `Root` (fieldset com o estado) e uma `Digit` por
 * caixa, com auto-avanço, setas, Backspace e colagem. Hidrata. Nomes acessíveis
 * chegam traduzidos por prop. Composição canônica:
 *
 * ```tsx
 * <OtpInput.Root value={code} onChange={setCode} length={6} label={t(…)} autoFocus>
 *   {Array.from({ length: 6 }, (_, index) => (
 *     // biome-ignore lint/suspicious/noArrayIndexKey: caixas posicionais de comprimento fixo
 *     <OtpInput.Digit key={index} index={index} label={String(index + 1)} />
 *   ))}
 * </OtpInput.Root>
 * ```
 */
export const OtpInput = {
  Root: OtpInputRoot,
  Digit: OtpInputDigit,
}

export type { OtpInputDigitProps } from './atoms/digit/digit.tsx'
export type { OtpInputRootProps } from './atoms/root/root.tsx'
export { useOtpInput } from './hooks/context.otp-input.hook.tsx'
