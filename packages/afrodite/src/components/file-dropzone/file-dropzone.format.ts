/** Formatos aceitos por padrão (atributo `accept`). */
export const DEFAULT_ACCEPT = '.pdf,.doc,.docx,.jpg,.jpeg,.png'
/** Limite padrão: 5 MB. */
export const DEFAULT_MAX = 5 * 1024 * 1024

/** Número e unidade (KB/MB), sem idioma. */
export const defaultFormatSize = (bytes: number): string => {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}
