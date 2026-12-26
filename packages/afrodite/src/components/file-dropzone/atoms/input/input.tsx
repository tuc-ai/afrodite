'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, InputHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'sr-only',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'type' | 'accept' | 'disabled' | 'onChange'
> &
  VariantProps<typeof variants>

/** O `<input type="file">` escondido: `id`, `accept`, `disabled` e a escolha vêm do `Root`. */
export const FileDropzoneInput: FC<FileDropzoneInputProps> = ({ className, variant, ...rest }) => {
  const { inputId, accept, disabled, select } = useFileDropzone()

  return (
    <input
      {...rest}
      id={inputId}
      type="file"
      accept={accept}
      disabled={disabled}
      onChange={(event) => select(event.target.files?.[0])}
      data-tag={tags.input}
      className={cn(variants({ variant }), className)}
    />
  )
}
