import { cva, type VariantProps } from 'class-variance-authority'
import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { FileText, type IconProps } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'size-5 shrink-0 text-accent',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneFileIconProps = IconProps & VariantProps<typeof variants>

/** Ícone decorativo do arquivo escolhido. */
export const FileDropzoneFileIcon: FC<FileDropzoneFileIconProps> = ({ className, variant, ...rest }) => (
  <FileText
    {...rest}
    aria-hidden="true"
    data-tag={tags.file.icon}
    className={cn(variants({ variant }), className)}
  />
)
