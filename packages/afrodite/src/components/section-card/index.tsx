import { SectionCardActions } from './atoms/actions/actions.tsx'
import { SectionCardDefinitionItem } from './atoms/definition/item.tsx'
import { SectionCardDefinitionList } from './atoms/definition/list.tsx'
import { SectionCardDefinitionTerm } from './atoms/definition/term.tsx'
import { SectionCardDefinitionValue } from './atoms/definition/value.tsx'
import { SectionCardDescription } from './atoms/description/description.tsx'
import { SectionCardHeader } from './atoms/header/header.tsx'
import { SectionCardHeading } from './atoms/heading/heading.tsx'
import { SectionCardRoot } from './atoms/root/root.tsx'
import { SectionCardTitle } from './atoms/title/title.tsx'

export const SectionCard = {
  Root: SectionCardRoot,
  Header: SectionCardHeader,
  Heading: SectionCardHeading,
  Title: SectionCardTitle,
  Description: SectionCardDescription,
  Actions: SectionCardActions,
  /** Lista termo → valor (dados somente leitura de um detalhe). */
  Definition: {
    List: SectionCardDefinitionList,
    Item: SectionCardDefinitionItem,
    Term: SectionCardDefinitionTerm,
    Value: SectionCardDefinitionValue,
  },
}

export type { SectionCardRootProps } from './atoms/root/root.tsx'
