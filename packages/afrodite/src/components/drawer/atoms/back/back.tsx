import type { FC } from 'react'
import { ChevronLeft } from '../../../icon/index.tsx'
import { IconButton } from '../../../icon-button/index.tsx'

export type DrawerBackProps = {
  label: string
  onClick: () => void
}

/**
 * Back is all-or-nothing: the label is required, so a chevron without an
 * accessible name is impossible. Delega ao `IconButton.Root` — sem `data-tag` próprio.
 */
export const DrawerBack: FC<DrawerBackProps> = ({ label, onClick }) => (
  <IconButton.Root onClick={onClick} label={label} appearance="ghost" palette="neutral" radius="full">
    <ChevronLeft className="size-6 text-content" />
  </IconButton.Root>
)
