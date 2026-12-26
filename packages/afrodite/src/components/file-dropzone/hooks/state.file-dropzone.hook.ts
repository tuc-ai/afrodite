'use client'

import { type DragEvent, type ReactNode, useId, useState } from 'react'
import { DEFAULT_ACCEPT, DEFAULT_MAX, defaultFormatSize } from '../file-dropzone.format.ts'

/**
 * Todos os textos chegam prontos em `labels` — inclusive as mensagens de erro,
 * que o componente só escolhe, nunca escreve. `tooLarge` é função porque o
 * limite é conhecido AQUI (em bytes) e a frase, lá fora.
 */
export type FileDropzoneLabels = {
  /** Chamada da área de soltar (ex.: "Arraste o arquivo ou clique para enviar"). */
  instruction: ReactNode
  /** Linha de apoio com formatos aceitos e limite. */
  hint?: ReactNode
  /** Nome acessível do botão que remove o arquivo escolhido. */
  remove: string
  invalidFormat: string
  tooLarge: (formattedLimit: string) => string
}

export type FileDropzoneOptions = {
  onSelect: (file: File | null) => void
  selected?: File | null
  /** Atributo accept, ex.: `.pdf,.doc,.docx,.jpg,.jpeg,.png`. */
  accept?: string
  maxSizeBytes?: number
  disabled?: boolean
  labels: FileDropzoneLabels
  /** Formatação do tamanho — o default usa número e unidade (KB/MB), sem idioma. */
  formatSize?: (bytes: number) => string
}

/** O que os átomos leem do `FileDropzone.Root`. */
export type FileDropzoneContextValue = {
  /** Amarra o `<label htmlFor>` da `Zone` ao `<input id>` do `Input`. */
  inputId: string
  state: 'idle' | 'dragging' | 'disabled'
  error: string | null
  labels: FileDropzoneLabels
  accept: string
  disabled: boolean | undefined
  selected: File | null | undefined
  formatSize: (bytes: number) => string
  select: (file: File | undefined) => void
  clear: () => void
  drag: {
    over: (event: DragEvent<HTMLLabelElement>) => void
    leave: () => void
    drop: (event: DragEvent<HTMLLabelElement>) => void
  }
}

/** Arrastar, validar (formato e tamanho) e escolher — a lógica do seletor, fora dos átomos. */
export const useFileDropzoneState = ({
  onSelect,
  selected,
  accept = DEFAULT_ACCEPT,
  maxSizeBytes = DEFAULT_MAX,
  disabled,
  labels,
  formatSize = defaultFormatSize,
}: FileDropzoneOptions): FileDropzoneContextValue => {
  const inputId = useId()
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const allowedExtensions = accept
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)

  const validateAndSelect = (file: File | undefined) => {
    if (!file) return
    const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`
    if (allowedExtensions.length > 0 && !allowedExtensions.includes(extension)) {
      setError(labels.invalidFormat)
      return
    }
    if (file.size > maxSizeBytes) {
      setError(labels.tooLarge(formatSize(maxSizeBytes)))
      return
    }
    setError(null)
    onSelect(file)
  }

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setDragActive(false)
    if (disabled) return
    validateAndSelect(event.dataTransfer.files?.[0])
  }

  return {
    inputId,
    state: disabled ? 'disabled' : dragActive ? 'dragging' : 'idle',
    error,
    labels,
    accept,
    disabled,
    selected,
    formatSize,
    select: validateAndSelect,
    clear: () => {
      onSelect(null)
      setError(null)
    },
    drag: {
      over: (event) => {
        event.preventDefault()
        if (!disabled) setDragActive(true)
      },
      leave: () => setDragActive(false),
      drop: handleDrop,
    },
  }
}
