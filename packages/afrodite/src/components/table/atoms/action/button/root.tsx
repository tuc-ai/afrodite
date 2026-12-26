import { Button, type ButtonProps } from '../../../../button/index.tsx'

/**
 * Ação de linha reaproveita o `Button` do design system — a tabela não tem um
 * botão próprio, só um apelido para quem compõe a partir de `Table.*`.
 */
export const TableActionButtonRoot = Button.Root

export type TableActionButtonRootProps = ButtonProps
