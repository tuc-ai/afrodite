import { Button, PageFeedback } from 'afrodite'

export default function Demo() {
  return (
    <PageFeedback.Section
      variant="not-found"
      code="404"
      title="Essa página não existe mais"
      description="O link pode ter mudado de lugar. Dá para achar tudo pela página inicial."
      action={<Button.Root>Ir para o início</Button.Root>}
    />
  )
}
