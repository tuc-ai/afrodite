import { AvatarInitials } from './atoms/initials/initials.tsx'
import { AvatarRoot } from './atoms/root/root.tsx'

export const Avatar = {
  Root: AvatarRoot,
  Initials: AvatarInitials,
}

export type { AvatarInitialsProps } from './atoms/initials/initials.tsx'
export type { AvatarRootProps } from './atoms/root/root.tsx'
export { initials as avatarInitials } from './avatar.initials.ts'
