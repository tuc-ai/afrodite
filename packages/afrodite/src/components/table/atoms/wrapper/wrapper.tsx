import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard:
        'relative flex w-full flex-col overflow-hidden rounded-lg border border-border bg-surface-raised text-content shadow-(--shadow-card)',
      /**
       * A casca do `standard` SEM o recorte — para a linha `lift` poder vazar
       * da borda no hover. O `overflow-hidden` fazia dois serviços, e sem ele
       * os dois viram trabalho explícito: as quinas de cima são arredondadas na
       * faixa do cabeçalho (1ª e última `th`) e as de baixo, na régua de
       * paginação. Raio interno = raio da casca − 1 px da borda, senão o fundo
       * aparece por fora do arco.
       *
       * As quinas saem da 1ª e da última `th` do DOM: elas não podem sumir por
       * breakpoint (`hidden md:table-cell`), senão a quina fica reta.
       */
      lift: 'relative flex w-full flex-col rounded-lg border border-border bg-surface-raised text-content shadow-(--shadow-card) [&_thead_th:first-child]:rounded-tl-[calc(var(--radius-lg)_-_1px)] [&_thead_th:last-child]:rounded-tr-[calc(var(--radius-lg)_-_1px)] [&>nav]:rounded-b-[calc(var(--radius-lg)_-_1px)]',
      bare: 'relative flex w-full flex-col',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableWrapperProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/** Casca da tabela: borda, elevação e o recorte que segura a barra de paginação. */
export const TableWrapper: FC<TableWrapperProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.wrapper} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
