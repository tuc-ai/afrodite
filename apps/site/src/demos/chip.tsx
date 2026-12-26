import { Chip } from 'afrodite'

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip.Root variant="success">Em dia</Chip.Root>
      <Chip.Root variant="warning">Vence hoje</Chip.Root>
      <Chip.Root variant="danger">Atrasado</Chip.Root>
      <Chip.Root variant="info">Em análise</Chip.Root>
      <Chip.Root>Sem prazo</Chip.Root>
      <Chip.Root variant="danger" layout="stacked">
        <Chip.Content>
          <Chip.Label>Atrasado</Chip.Label>
          <Chip.Detail>há 3 dias</Chip.Detail>
        </Chip.Content>
      </Chip.Root>
    </div>
  )
}
