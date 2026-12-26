'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Copia `value` para a área de transferência; `copied` fica verdadeiro por 2s
 * depois de uma cópia bem-sucedida (o timer é limpo no unmount).
 */
export const useCopyToClipboard = (value: string) => {
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timeout.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard bloqueado (permissão/contexto inseguro): sem feedback falso.
    }
  }

  return { copied, copy }
}
