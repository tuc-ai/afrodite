'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'font-medium text-content text-sm',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneInstructionProps = HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof variants>

/** Sem filhos, mostra `labels.instruction` do `Root`. É ela que dá nome ao campo. */
export const FileDropzoneInstruction: FC<FileDropzoneInstructionProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  const { labels } = useFileDropzone()
  return (
    <p {...rest} data-tag={tags.instruction} className={cn(variants({ variant }), className)}>
      {children ?? labels.instruction}
    </p>
  )
}
