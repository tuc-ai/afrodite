'use client'

import { Pagination } from 'afrodite'
import { useState } from 'react'

export default function Demo() {
  const [page, setPage] = useState(4)
  return (
    <Pagination.Root
      page={page}
      total={12}
      onPageChange={setPage}
      labels={{
        navigation: 'Páginas',
        previous: 'Página anterior',
        next: 'Próxima página',
        page: 'Página {page}',
      }}
    />
  )
}
