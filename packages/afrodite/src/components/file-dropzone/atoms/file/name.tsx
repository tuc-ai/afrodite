'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'truncate font-medium text-content text-sm',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneFileNameProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof variants>

/** Nome do arquivo escolhido. */
export const FileDropzoneFileName: FC<FileDropzoneFileNameProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  const { selected } = useFileDropzone()
  return (
    <p {...rest} data-tag={tags.file.name} className={cn(variants({ variant }), className)}>
      {children ?? selected?.name}
    </p>
  )
}
