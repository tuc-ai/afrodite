'use client'

import { cva } from 'class-variance-authority'
import type { FC, LabelHTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { useFileDropzone } from '../../hooks/context.file-dropzone.hook.tsx'
import { tags } from '../../props.ts'

const variants = cva(
  [
    'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center',
    'transition-colors duration-(--duration-fast)',
  ],
  {
    variants: {
      state: {
        idle: 'border-border hover:border-accent hover:bg-surface-hover',
        dragging: 'border-accent bg-accent-subtle/40',
        disabled: 'pointer-events-none border-border opacity-60',
      },
    },
    defaultVariants: { state: 'idle' },
  },
)

export type FileDropzoneZoneProps = LabelHTMLAttributes<HTMLLabelElement>

/** A área de soltar: `<label>` do `FileDropzone.Input`, com arrastar e o eixo `state` vindos do `Root`. */
export const FileDropzoneZone: FC<FileDropzoneZoneProps> = ({ children, className, ...rest }) => {
  const { inputId, state, drag } = useFileDropzone()

  return (
    <label
      {...rest}
      htmlFor={inputId}
      onDragOver={drag.over}
      onDragLeave={drag.leave}
      onDrop={drag.drop}
      data-tag={tags.zone}
      className={cn(variants({ state }), className)}
    >
      {children}
    </label>
  )
}
