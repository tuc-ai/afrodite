'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-content-muted text-xs',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneFileSizeProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

/** Tamanho do arquivo escolhido, já formatado. */
export const FileDropzoneFileSize: FC<FileDropzoneFileSizeProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  const { selected, formatSize } = useFileDropzone()
  return (
    <p {...rest} data-tag={tags.file.size} className={cn(variants({ variant }), className)}>
      {children ?? (selected ? formatSize(selected.size) : null)}
    </p>
  )
}
