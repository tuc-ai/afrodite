import type { FC } from 'react'
import { User } from '../../../icon/index.tsx'
import { initials } from '../../avatar.initials.ts'
import { tags } from '../../props.ts'

export type AvatarInitialsProps = {
  /** Nome completo para derivar as iniciais; sem nome, cai no ícone de pessoa. */
  name?: string | null
}

/** Conteúdo do avatar: as iniciais como texto puro ou, sem nome, o ícone de pessoa. */
export const AvatarInitials: FC<AvatarInitialsProps> = ({ name }) => {
  const label = initials(name)

  return label || <User data-tag={tags.initials} className="size-4" />
}
