import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'flex flex-col gap-5 rounded-xl border border-border bg-(--surface-card) p-5 shadow-(--shadow-card) sm:p-6',
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type SectionCardRootProps = HTMLAttributes<HTMLElement> & VariantProps<typeof variants>

/**
 * O cartão de seção das telas de detalhe: título, apoio, ações à direita e o
 * conteúdo. A mesma moldura em toda aba (dados, parâmetros, domínios…), para a
 * tela ler como um documento e não como um mosaico.
 */
export const SectionCardRoot: FC<SectionCardRootProps> = ({ children, className, variant, ...rest }) => (
  <section {...rest} data-tag={tags.root} className={cn(variants({ variant }), className)}>
    {children}
  </section>
)
