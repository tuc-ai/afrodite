import { StateNoticeActions } from './atoms/actions/actions.tsx'
import { StateNoticeContent } from './atoms/content/content.tsx'
import { StateNoticeIllustration } from './atoms/illustration/illustration.tsx'
import { StateNoticeRoot } from './atoms/root/root.tsx'
import { StateNoticeText } from './atoms/text/text.tsx'
import { StateNoticeTitle } from './atoms/title/title.tsx'

export const StateNotice = {
  Root: StateNoticeRoot,
  Illustration: StateNoticeIllustration,
  Content: StateNoticeContent,
  Title: StateNoticeTitle,
  Text: StateNoticeText,
  Actions: StateNoticeActions,
}

export type { StateNoticeReason, StateNoticeRootProps, StateNoticeTone } from './atoms/root/root.tsx'
