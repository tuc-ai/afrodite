import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Toast } from './index.tsx'
import { tags } from './props.ts'

const byTag = (container: HTMLElement, tag: string) =>
  container.querySelector(`[data-tag="${tag}"]`) as HTMLElement

describe('Toast atoms', () => {
  it('keeps the viewport 30rem wide, capped by the window', () => {
    render(<Toast.Viewport />)
    const viewport = byTag(document.body, tags.viewport)

    expect(viewport).toHaveClass('w-120', 'max-w-[calc(100vw-2rem)]', 'flex', 'flex-col')
  })

  it('sets the title one step above the text-sm body', () => {
    const title = byTag(render(<Toast.Title>Sucesso</Toast.Title>).container, tags.title)

    expect(title).toHaveClass('text-lg', 'leading-7', 'font-semibold', 'text-content')
  })

  it('draws the context line as one quiet truncated line on theme tokens', () => {
    const { container } = render(<Toast.Context className="extra">SAF-12 · Segurança</Toast.Context>)
    const context = byTag(container, tags.context)

    expect(context.tagName).toBe('P')
    expect(context).toHaveTextContent('SAF-12 · Segurança')
    expect(context).toHaveClass('truncate', 'text-xs', 'text-content-muted', 'extra')
    expect(context.className).not.toMatch(/\bdark:|#[0-9a-f]{3,8}\b|oklch\(/i)
  })

  it('renders one keyboard-reachable action button named by its label', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Toast.Action onClick={onClick}>Recarregar</Toast.Action>)

    await user.tab()
    const action = screen.getByRole('button', { name: 'Recarregar' })
    expect(action).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
