import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'min-w-0',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type PageHeaderHeadingProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof variants> & {
    /** O voltar (`BackLink`) à esquerda do título, centrado na linha do `h1`. */
    back?: ReactNode
  }

/** Coluna do título e da descrição (à esquerda das ações). */
export const PageHeaderHeading: FC<PageHeaderHeadingProps> = ({
  children,
  className,
  variant,
  back,
  ...rest
}) =>
  back ? (
    <div
      {...rest}
      data-tag={tags.heading}
      className={cn('flex items-start gap-2', variants({ variant }), className)}
    >
      {back}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  ) : (
    <div {...rest} data-tag={tags.heading} className={cn(variants({ variant }), className)}>
      {children}
    </div>
  )
