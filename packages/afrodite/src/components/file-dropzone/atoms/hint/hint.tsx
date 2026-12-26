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

export type FileDropzoneHintProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

/** Sem filhos, mostra `labels.hint` do `Root`. */
export const FileDropzoneHint: FC<FileDropzoneHintProps> = ({ children, className, variant, ...rest }) => {
  const { labels } = useFileDropzone()
  return (
    <p {...rest} data-tag={tags.hint} className={cn(variants({ variant }), className)}>
      {children ?? labels.hint}
    </p>
  )
}
