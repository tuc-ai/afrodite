import type { ReactNode } from 'react'

/** Teto do corpo do número herói, em px — o tamanho "natural" quando cabe. */
export const HERO_MAX_PX = 30
/** Piso: abaixo disto o herói deixa de ser herói; um valor maior que isto quebra linha. */
export const HERO_MIN_PX = 18
/**
 * Coeficiente `cqw × caracteres`: reserva ~25% da largura ao selo do ícone e ao vão,
 * e assume ~0,57em por caractere (dígitos tabulares em negrito).
 */
export const HERO_FIT_COEFFICIENT = 130

/**
 * O número se dimensiona pelo CARD e pelo próprio comprimento: quatro por
 * linha em 1440px, "R$ 4.409.788,25" a 30px passava por cima do selo do ícone
 * e encostava na borda — e truncar dinheiro não é opção. `heroValueSize`
 * calcula o corpo em `cqw` (1% da largura do card, daí o `@container` na
 * raiz) dividido pelo número de caracteres, com piso e teto: um "33.972" fica
 * nos 30px em qualquer card, um valor em reais de sete dígitos desce só o
 * necessário para caber ao lado do ícone. Medir a janela (`sm:`/`xl:`) não
 * serviria — ela não diz quantos cards dividem a linha.
 *
 * Só texto tem comprimento conhecido; um `ReactNode` qualquer fica no teto.
 */
export const heroValueSize = (value: ReactNode): string | undefined => {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined
  const length = Math.max(String(value).length, 1)
  return `clamp(${HERO_MIN_PX}px, ${(HERO_FIT_COEFFICIENT / length).toFixed(2)}cqw, ${HERO_MAX_PX}px)`
}
