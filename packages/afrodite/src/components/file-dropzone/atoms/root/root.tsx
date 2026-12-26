'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { FileDropzoneContext } from '../../hooks/context.file-dropzone.hook.tsx'
import { type FileDropzoneOptions, useFileDropzoneState } from '../../hooks/state.file-dropzone.hook.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex flex-col gap-2',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'children'> &
  VariantProps<typeof variants> &
  FileDropzoneOptions & {
    children: ReactNode
  }

/** Seletor de arquivo com arrastar-e-soltar (e clique para procurar): estado, validação e o contêiner. */
export const FileDropzoneRoot: FC<FileDropzoneRootProps> = ({
  children,
  className,
  variant,
  onSelect,
  selected,
  accept,
  maxSizeBytes,
  disabled,
  labels,
  formatSize,
  ...rest
}) => {
  const value = useFileDropzoneState({
    onSelect,
    selected,
    accept,
    maxSizeBytes,
    disabled,
    labels,
    formatSize,
  })

  return (
    <FileDropzoneContext.Provider value={value}>
      <div {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
        {children}
      </div>
    </FileDropzoneContext.Provider>
  )
}
