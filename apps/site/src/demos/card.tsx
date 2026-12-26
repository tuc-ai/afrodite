import { Button, Card, Chip } from 'afrodite'
import { Users } from 'afrodite/icons'

export default function Demo() {
  return (
    <Card.Root className="w-full max-w-sm">
      <Card.Header>
        <Card.Icon>
          <Users className="size-5" />
        </Card.Icon>
        <Card.Title>Time de campo</Card.Title>
        <Card.Actions>
          <Chip.Root variant="success">Ativo</Chip.Root>
        </Card.Actions>
      </Card.Header>
      <Card.Content>
        <p className="text-content-muted text-sm">
          12 pessoas em 4 cidades. A próxima visita é na quinta, às 9h.
        </p>
        <Button.Root size="sm" appearance="outline" className="mt-4">
          Abrir agenda
        </Button.Root>
      </Card.Content>
    </Card.Root>
  )
}
