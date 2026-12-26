import { type RenderOptions, type RenderResult, render } from '@testing-library/react'
import type { ReactElement } from 'react'

/** "Checked in both themes" has to be something that runs. */
export function renderWithTheme(
  ui: ReactElement,
  { theme = 'light', ...options }: RenderOptions & { theme?: 'light' | 'dark' } = {},
): RenderResult {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  return render(ui, options)
}
