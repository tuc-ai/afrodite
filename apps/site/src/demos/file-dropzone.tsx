'use client'

import { FileDropzone } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [file, setFile] = useState<File | null>(null)
  return (
    <FileDropzone.Root
      className="w-full max-w-md"
      selected={file}
      onSelect={setFile}
      accept=".pdf,.png,.jpg"
      maxSizeBytes={5 * 1024 * 1024}
      labels={{
        instruction: 'Arraste o documento ou clique para escolher',
        hint: 'PDF, PNG ou JPG, até 5 MB',
        remove: 'Tirar arquivo',
        invalidFormat: 'Esse formato não entra. Use PDF, PNG ou JPG.',
        tooLarge: (limit) => `O arquivo passa de ${limit}.`,
      }}
    >
      {file ? (
        <FileDropzone.File.Root>
          <FileDropzone.File.Icon />
          <div className="min-w-0 flex-1">
            <FileDropzone.File.Name />
            <FileDropzone.File.Size />
          </div>
          <FileDropzone.File.Remove />
        </FileDropzone.File.Root>
      ) : (
        <FileDropzone.Zone>
          <FileDropzone.Icon />
          <FileDropzone.Instruction />
          <FileDropzone.Hint />
          <FileDropzone.Input />
        </FileDropzone.Zone>
      )}
      <FileDropzone.Error />
    </FileDropzone.Root>
  )
}
