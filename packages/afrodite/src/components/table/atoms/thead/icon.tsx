import { cva, type VariantProps } from 'class-variance-authority'
import type { FC } from 'react'
import { cn } from '../../../../cn.ts'
import type { IconComponent, IconProps } from '../../../icon/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'inline-block size-4 shrink-0 align-middle text-content-muted',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableHeaderIconProps = IconProps &
  VariantProps<typeof variants> & {
    name: IconComponent
  }

/** Ícone auxiliar do cabeçalho (ordenação, ajuda). Decorativo por padrão. */
export const TableHeaderIcon: FC<TableHeaderIconProps> = ({ name: Icon, variant, className, ...rest }) => (
  <Icon
    {...rest}
    aria-hidden="true"
    className={cn(variants({ variant }), className)}
    data-tag={tags.header.icon}
  />
)
