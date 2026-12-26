import { Button, Tooltip } from 'afrodite'

export default function Demo() {
  return (
    <Tooltip.Root content="Volta para a fila de quem abriu">
      <Button.Root appearance="outline">Devolver pedido</Button.Root>
    </Tooltip.Root>
  )
}
