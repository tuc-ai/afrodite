import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

/**
 * O cabeçalho é uma FAIXA, não uma linha de dados que perdeu o conteúdo: fundo
 * `surface-strong` — o degrau da escala que existe para faixas estruturais,
 * porque `sunken` e `hover` são a MESMA cor no tema claro e uma faixa em
 * `sunken` fica com a cara de "linha com o mouse em cima". Fio inferior
 * `border-strong` fecha a fronteira: ela se vê, não se lê.
 *
 * **Fundo sólido, sem `backdrop-blur`.** O blur cria uma camada própria de
 * composição, e o Chromium recorta essa camada pelo RETÂNGULO da casca, não
 * pelo raio: nas duas quinas de cima aparecia um quadrado claro (o fundo
 * borrado) por cima do arco da borda — a quina parecia lascada. E o blur não
 * tinha o que borrar: o `sticky` do `standard` nunca grudava, porque a casca
 * (`overflow-hidden`) é o contêiner de rolagem mais próximo e ela não rola. A
 * faixa fica estática; quem precisar de cabeçalho grudado dentro de uma grade
 * com altura e rolagem própria pede `sticky` — sólido também, pelo mesmo motivo.
 */
const variants = cva('', {
  variants: {
    variant: {
      standard: 'border-b border-border-strong bg-surface-strong',
      sticky: 'sticky top-0 z-10 border-b border-border-strong bg-surface-strong',
      bordered: 'border-b border-border-strong bg-surface-strong',
      custom: '',
    },
  },
  defaultVariants: {
    variant: 'standard',
  },
})

type TableHeaderRootProps = React.HTMLAttributes<HTMLTableSectionElement> & VariantProps<typeof variants>

export const TableHeaderRoot: React.FC<TableHeaderRootProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  return (
    <thead {...rest} data-tag={tags.header.root} className={cn(variants({ variant }), className)}>
      {children}
    </thead>
  )
}
