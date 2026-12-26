'use client'

import { createContext, useContext } from 'react'
import type { FileDropzoneContextValue } from './state.file-dropzone.hook.ts'

export const FileDropzoneContext = createContext<FileDropzoneContextValue | null>(null)

/** O estado do seletor para os átomos — só dentro de `<FileDropzone.Root>`. */
export const useFileDropzone = (): FileDropzoneContextValue => {
  const context = useContext(FileDropzoneContext)
  if (!context) {
    throw new Error('[FileDropzone] useFileDropzone precisa estar dentro de <FileDropzone.Root>.')
  }
  return context
}
