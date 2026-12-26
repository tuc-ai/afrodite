import { Badge } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge.Root palette="brand">Novo</Badge.Root>
      <Badge.Root>Rascunho</Badge.Root>
      <Badge.Root palette="warning">Beta</Badge.Root>
      <Badge.Root palette="success" emphasis="normal">
        Publicado
      </Badge.Root>
    </div>
  )
}
