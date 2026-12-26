import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import type { StateNoticeReason } from '../../../state-notice/index.tsx'
import { tags } from '../../props.ts'

const variants = cva('relative', {
  variants: {
    /**
     * Estica até o fim de uma coluna flex com altura, como o bloco real estica —
     * a tabela que ocupa o resto da tela. Fora dessa coluna não faz nada.
     * Repita no `Skeleton.Fallback.Ghost`.
     */
    stretch: {
      true: 'flex min-h-0 flex-1 flex-col',
      false: '',
    },
  },
  defaultVariants: {
    stretch: false,
  },
})

export type SkeletonFallbackRootProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof variants>

export type SkeletonFallbackNotice = {
  title: string
  /** Falha de leitura (default) ou falta de permissão — troca o selo. */
  reason?: StateNoticeReason
  /** Texto de apoio: o que fazer — tentar de novo, pedir acesso. */
  children: ReactNode
}

/**
 * Bloco degradado que mantém o LUGAR do bloco: o esqueleto do próprio bloco
 * (parado, sem pulso — pulso diz "carregando", e aqui já se sabe que não vem)
 * com o aviso por cima, num card pequeno centralizado. A alternativa — uma
 * faixa fina ou um card de erro no lugar do bloco — derrubava a estrutura da
 * página: o vizinho ficava sozinho na linha e o que vinha abaixo subia, e a
 * tela lia como quebrada, não como "sem este dado".
 *
 * O aviso é SEMPRE o `StateNotice` - a peça do estado vazio (o leque de cards,
 * título e texto de apoio) no tom de aviso, composto pelo
 * consumidor dentro de `Skeleton.Fallback.Card`: o aviso de uma linha com
 * ícone solto não tem como voltar para nenhuma tela.
 */
export const SkeletonFallbackRoot: FC<SkeletonFallbackRootProps> = ({
  children,
  className,
  stretch,
  ...rest
}) => (
  <div {...rest} data-tag={tags.fallback.root} className={cn(variants({ stretch }), className)}>
    {children}
  </div>
)
