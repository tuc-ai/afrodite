import { PaginationRoot } from './atoms/root/root.tsx'

export const Pagination = { Root: PaginationRoot }

export type { PaginationLabels, PaginationRootProps } from './atoms/root/root.tsx'
export { buildPageSequence } from './pagination.sequence.ts'
