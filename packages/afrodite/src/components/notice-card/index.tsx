import { NoticeCardContent } from './atoms/content/content.tsx'
import { NoticeCardDocument } from './atoms/document/document.tsx'
import { NoticeCardIllustration } from './atoms/illustration/illustration.tsx'
import { NoticeCardRoot } from './atoms/root/root.tsx'
import { NoticeCardText } from './atoms/text/text.tsx'
import { NoticeCardTitle } from './atoms/title/title.tsx'

export const NoticeCard = {
  Root: NoticeCardRoot,
  Content: NoticeCardContent,
  Title: NoticeCardTitle,
  Text: NoticeCardText,
  Illustration: NoticeCardIllustration,
  Document: NoticeCardDocument,
}

export type { NoticeCardDocumentProps } from './atoms/document/document.tsx'
export type { NoticeIllustrationName } from './atoms/illustration/drawings.tsx'
export type { NoticeCardRootProps, NoticeCardTone } from './atoms/root/root.tsx'
