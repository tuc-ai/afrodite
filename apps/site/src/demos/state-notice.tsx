import { Button, StateNotice } from 'afrodite'

export default function Demo() {
  return (
    <StateNotice.Root tone="empty" framed className="max-w-xl">
      <StateNotice.Illustration tone="empty" />
      <StateNotice.Content>
        <StateNotice.Title>Nenhum pedido por aqui</StateNotice.Title>
        <StateNotice.Text>Quando alguém abrir um pedido, ele aparece nesta lista.</StateNotice.Text>
      </StateNotice.Content>
      <StateNotice.Actions>
        <Button.Root>Abrir o primeiro</Button.Root>
      </StateNotice.Actions>
    </StateNotice.Root>
  )
}
