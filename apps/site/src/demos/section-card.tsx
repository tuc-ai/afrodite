import { Button, SectionCard } from 'afrodite'

export default function Demo() {
  return (
    <SectionCard.Root className="w-full max-w-lg">
      <SectionCard.Header>
        <SectionCard.Heading>
          <SectionCard.Title>Dados do contrato</SectionCard.Title>
          <SectionCard.Description>Conferidos em 12 de março</SectionCard.Description>
        </SectionCard.Heading>
        <SectionCard.Actions>
          <Button.Root size="sm" appearance="outline">
            Editar
          </Button.Root>
        </SectionCard.Actions>
      </SectionCard.Header>
      <SectionCard.Definition.List>
        <SectionCard.Definition.Item>
          <SectionCard.Definition.Term>Responsável</SectionCard.Definition.Term>
          <SectionCard.Definition.Value>Marina Duarte</SectionCard.Definition.Value>
        </SectionCard.Definition.Item>
        <SectionCard.Definition.Item>
          <SectionCard.Definition.Term>Vigência</SectionCard.Definition.Term>
          <SectionCard.Definition.Value>12 meses</SectionCard.Definition.Value>
        </SectionCard.Definition.Item>
      </SectionCard.Definition.List>
    </SectionCard.Root>
  )
}
