import type { FC, ReactNode } from 'react'

export type TableLoadingRootProps = {
  loading?: boolean
  children?: ReactNode
}

/**
 * Portão do estado de carregamento — render condicional puro, sem estado nem
 * handler, o que mantém o átomo executável no servidor.
 */
export const TableLoadingRoot: FC<TableLoadingRootProps> = ({ children, loading = false }) =>
  loading ? children : null
