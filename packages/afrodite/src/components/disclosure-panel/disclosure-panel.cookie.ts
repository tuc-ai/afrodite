/**
 * A leitura do cookie de `DisclosurePanel.Root persistCookie` — **sem**
 * `'use client'` de propósito: o servidor lê o cookie com esta função para
 * passar `defaultExpanded` (valor importado de módulo client num Server
 * Component vira referência de client, não a função).
 *
 * Valor do cookie → aberto? Ausente ou desconhecido = `fallback` (padrão: aberto).
 */
export const parseDisclosureCookie = (value: string | undefined, fallback = true): boolean =>
  value === 'closed' ? false : value === 'open' ? true : fallback
