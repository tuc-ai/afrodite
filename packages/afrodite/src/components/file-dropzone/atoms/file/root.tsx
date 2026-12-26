import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type FileDropzoneFileRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** O arquivo já escolhido: ícone, nome, tamanho e o botão de remover. */
export const FileDropzoneFileRoot: FC<FileDropzoneFileRootProps> = ({
  children,
  className,
  variant,
  ...rest
}) => (
  <div {...rest} data-tag={tags.file.root} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
