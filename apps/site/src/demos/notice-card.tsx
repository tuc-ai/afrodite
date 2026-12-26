import { NoticeCard } from 'afrodite'

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <NoticeCard.Root tone="warning">
        <NoticeCard.Illustration name="documents" />
        <NoticeCard.Content>
          <NoticeCard.Title>Falta um documento</NoticeCard.Title>
          <NoticeCard.Text>Envie o comprovante de endereço para liberar o cadastro.</NoticeCard.Text>
        </NoticeCard.Content>
      </NoticeCard.Root>
      <NoticeCard.Root tone="success">
        <NoticeCard.Illustration name="approved" />
        <NoticeCard.Content>
          <NoticeCard.Title>Cadastro aprovado</NoticeCard.Title>
          <NoticeCard.Text>Você já pode convidar o seu time.</NoticeCard.Text>
        </NoticeCard.Content>
      </NoticeCard.Root>
    </div>
  )
}
