import { cva, type VariantProps } from 'class-variance-authority'
import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import { type IconProps, UploadCloud } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'size-7 text-accent',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneIconProps = IconProps & VariantProps<typeof variants>

/** Ícone decorativo da área de soltar. */
export const FileDropzoneIcon: FC<FileDropzoneIconProps> = ({ className, variant, ...rest }) => (
  <UploadCloud
    {...rest}
    aria-hidden="true"
    data-tag={tags.icon}
    className={cn(variants({ variant }), className)}
  />
)
