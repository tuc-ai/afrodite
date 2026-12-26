import type { Metadata } from 'next'
import { entries } from '@/catalog'
import { ComponentGallery } from '@/ui/component-gallery'

export const metadata: Metadata = {
  title: 'Componentes',
  description: 'Os componentes da Afrodite: quando usar cada um, exemplo vivo e código.',
}

export default function ComponentsPage() {
  return (
    <div className="band pt-14 lg:pt-20">
      <h1 className="title-xl">Componentes</h1>
      <p className="lead mt-5 max-w-2xl text-content-muted">
        São {entries.length}. Cada um é feito de partes com nome, e você monta só as que a tela pede. Todos
        funcionam pelo teclado, no claro e no escuro.
      </p>
      <ComponentGallery />
    </div>
  )
}
