'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { X } from '../../../icon/index.tsx'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'cursor-pointer rounded-full p-1.5 text-content-muted transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneFileRemoveProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'onClick' | 'aria-label'
> &
  VariantProps<typeof variants>

/** Remove o arquivo escolhido (e o erro); o nome acessível é `labels.remove`. */
export const FileDropzoneFileRemove: FC<FileDropzoneFileRemoveProps> = ({ className, variant, ...rest }) => {
  const { labels, clear } = useFileDropzone()

  return (
    <button
      type="button"
      {...rest}
      onClick={clear}
      aria-label={labels.remove}
      data-tag={tags.file.remove}
      className={cn(variants({ variant }), className)}
    >
      <X className="size-5" aria-hidden="true" />
    </button>
  )
}
