import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('', {
  variants: {
    variant: {
      standard: 'w-full overflow-x-auto',
      /** Para grades responsivas: as colunas se adaptam ou somem, sem barra residual. */
      fluid: 'w-full overflow-x-clip',
      /**
       * `fluid` sem o recorte horizontal, para a linha `lift` crescer além da
       * borda. Só para grade `fluid` (que já cabe na largura): grade larga
       * precisa de rolagem, e rolagem recorta os DOIS eixos — `overflow-x: auto`
       * força o `y` a `auto` também.
       */
      lift: 'w-full overflow-visible',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

export type TableScrollProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

/**
 * Na variante padrão, a rolagem horizontal fica só na grade — a paginação
 * permanece visível. Grades `fluid` não rolam: elas escondem colunas por
 * breakpoint e ocupam exatamente a largura disponível.
 */
export const TableScroll: FC<TableScrollProps> = ({ children, className, variant, ...rest }) => (
  <div {...rest} data-tag={tags.scroll} className={cn(variants({ variant }), className)}>
    {children}
  </div>
)
