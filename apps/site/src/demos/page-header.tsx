import { Button, PageHeader } from 'afrodite'

export default function Demo() {
  return (
    <PageHeader.Root className="w-full">
      <PageHeader.Heading>
        <PageHeader.Title>Pedidos</PageHeader.Title>
        <PageHeader.Description>Tudo que chegou pelo app e pelo site</PageHeader.Description>
      </PageHeader.Heading>
      <PageHeader.Actions>
        <Button.Root>Novo pedido</Button.Root>
      </PageHeader.Actions>
    </PageHeader.Root>
  )
}
