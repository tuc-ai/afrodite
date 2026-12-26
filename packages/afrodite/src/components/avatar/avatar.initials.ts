/** Duas letras do nome: primeira e última palavra (ou as duas primeiras letras de um nome só). */
export const initials = (name?: string | null): string => {
  if (!name) return ''
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]
  if (!first) return ''
  if (parts.length === 1) return first.slice(0, 2).toUpperCase()
  const last = parts[parts.length - 1]
  return `${first.charAt(0)}${last?.charAt(0) ?? ''}`.toUpperCase()
}
