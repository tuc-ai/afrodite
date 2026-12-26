import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { CardRoot } from '../root/root.tsx'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'animate-pulse rounded-md border border-border bg-surface-hover',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

type BoneProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Bloco fantasma da grade — auxiliar, não exportado. */
const Bone: FC<BoneProps> = ({ className, variant, ...rest }) => (
  <div {...rest} className={cn(variants({ variant }), className)} />
)

export type CardSkeletonProps = {
  className?: string
}

/** Cartão `metric` parado, com a grade fantasma do conteúdo; escondido do leitor de tela. */
export const CardSkeleton: FC<CardSkeletonProps> = ({ className }) => {
  return (
    <CardRoot mode="metric" aria-hidden="true" className={cn('pointer-events-none', className)}>
      <div className="relative z-10 flex h-full flex-1 flex-col">
        <div className="mb-6 flex items-center gap-3">
          <Bone className="h-9 w-9" />
          <Bone className="h-4 w-40 max-w-[60%]" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Bone className="h-[72px]" />
            <Bone className="h-[72px]" />
          </div>

          <Bone className="h-4 w-28" />

          <div className="flex min-h-0 flex-1 flex-col gap-2">
            <Bone className="h-14" />
            <Bone className="h-14" />
            <Bone className="h-14" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Bone className="h-3" />
            <Bone className="h-3" />
            <Bone className="h-3" />
          </div>
        </div>
      </div>
    </CardRoot>
  )
}
