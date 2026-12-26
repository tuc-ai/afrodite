export type TableFieldSkeleton = {
  /** Largura da barra principal, em classe utilitária (`w-40`). */
  width: string
  /** Formato: texto, pílula (chip) ou avatar. */
  shape?: 'text' | 'pill' | 'circle'
  /** Segunda linha, para célula de duas alturas (nome + e-mail, pílula + data). */
  sub?: string
  /** Avatar antes do texto. */
  lead?: boolean
}

export type TableField<TSort extends string = string> = {
  /** Identidade da coluna no array. Não vai para o DOM. */
  key: string
  label: string
  sort?: TSort
  /** Classe de responsividade (`hidden sm:table-cell`) ou alinhamento. */
  className?: string
  /** Alinha o conteúdo à direita — a coluna de ações. */
  align?: 'end'
  /** Como a coluna aparece enquanto carrega. Sem isto, uma barra padrão. */
  skeleton?: TableFieldSkeleton
}
