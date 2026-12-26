'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'text-danger text-xs',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneErrorProps = Omit<HTMLAttributes<HTMLParagraphElement>, 'children'> &
  VariantProps<typeof variants>

export const FileDropzoneError: FC<FileDropzoneErrorProps> = ({ className, variant, ...rest }) => {
  const { error } = useFileDropzone()

  return error ? (
    <p {...rest} role="alert" data-tag={tags.error} className={cn(variants({ variant }), className)}>
      {error}
    </p>
  ) : null
}
