import { Button } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button.Root>Salvar alterações</Button.Root>
      <Button.Root palette="neutral" appearance="outline">
        Cancelar
      </Button.Root>
      <Button.Root appearance="ghost">Ver histórico</Button.Root>
      <Button.Root palette="danger">Excluir</Button.Root>
      <Button.Root state="loading" pendingLabel="Salvando">
        Salvar
      </Button.Root>
      <Button.Root disabled>Indisponível</Button.Root>
    </div>
  )
}
