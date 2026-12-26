import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { Tree, type TreeNode } from './index.tsx'

const nodes: TreeNode[] = [
  {
    id: 'alpha',
    label: 'Alpha',
    context: 'primary',
    count: { value: 2, label: '2 entries' },
    children: [
      { id: 'alpha-one', label: 'One' },
      { id: 'alpha-two', label: 'Two' },
    ],
  },
  { id: 'beta', label: 'Beta' },
  { id: 'gamma', label: 'Gamma', children: [{ id: 'gamma-one', label: 'Delta' }] },
]

const item = (name: string | RegExp) => screen.getByRole('treeitem', { name })

describe('Tree', () => {
  it('test_renders_apg_roles_levels_and_positions', () => {
    render(<Tree.Root label="Sources" nodes={nodes} defaultExpanded={['alpha']} />)

    expect(screen.getByRole('tree', { name: 'Sources' })).toBeInTheDocument()
    const alpha = item('Alpha 2 entries')
    expect(alpha).toHaveAttribute('aria-level', '1')
    expect(alpha).toHaveAttribute('aria-expanded', 'true')
    expect(alpha).toHaveAttribute('aria-setsize', '3')
    expect(alpha).toHaveAttribute('aria-posinset', '1')
    expect(alpha).toHaveAccessibleDescription('primary')
    expect(item('Two')).toHaveAttribute('aria-level', '2')
    expect(item('Two')).toHaveAttribute('aria-posinset', '2')
    expect(item('Beta')).not.toHaveAttribute('aria-expanded')
    expect(item('Gamma')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getAllByRole('group')).toHaveLength(1)
    expect(alpha).not.toHaveAttribute('aria-selected')
  })

  it('test_count_name_comes_from_caller_and_value_is_hidden', () => {
    render(<Tree.Root label="Sources" nodes={nodes} />)

    expect(item('Alpha 2 entries')).toBeInTheDocument()
    expect(screen.getByText('2')).toHaveAttribute('aria-hidden', 'true')
  })

  it('test_single_tab_stop_moves_with_arrows_home_end', async () => {
    const user = userEvent.setup()
    render(<Tree.Root label="Sources" nodes={nodes} />)

    expect(screen.getAllByRole('treeitem').filter((el) => el.tabIndex === 0)).toHaveLength(1)
    await user.tab()
    expect(item(/Alpha/)).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(item('Beta')).toHaveFocus()
    expect(item('Beta')).toHaveAttribute('tabindex', '0')
    expect(item(/Alpha/)).toHaveAttribute('tabindex', '-1')
    await user.keyboard('{End}')
    expect(item('Gamma')).toHaveFocus()
    await user.keyboard('{Home}')
    expect(item(/Alpha/)).toHaveFocus()
    await user.keyboard('{ArrowUp}')
    expect(item(/Alpha/)).toHaveFocus()
  })

  it('test_arrow_right_opens_then_enters_and_arrow_left_returns', async () => {
    const user = userEvent.setup()
    render(<Tree.Root label="Sources" nodes={nodes} />)

    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(item(/Alpha/)).toHaveAttribute('aria-expanded', 'true')
    expect(item(/Alpha/)).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(item('One')).toHaveFocus()
    await user.keyboard('{ArrowLeft}')
    expect(item(/Alpha/)).toHaveFocus()
    await user.keyboard('{ArrowLeft}')
    expect(item(/Alpha/)).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('treeitem', { name: 'One' })).not.toBeInTheDocument()
  })

  it('test_type_ahead_jumps_to_label_prefix', async () => {
    const user = userEvent.setup()
    render(<Tree.Root label="Sources" nodes={nodes} />)

    const now = vi.spyOn(Date, 'now').mockReturnValue(1_000)
    await user.tab()
    await user.keyboard('be')
    expect(item('Beta')).toHaveFocus()
    now.mockReturnValue(2_000)
    await user.keyboard('g')
    expect(item('Gamma')).toHaveFocus()
    now.mockRestore()
  })

  it('test_on_activate_fires_on_click_and_enter_for_leaf_and_branch', async () => {
    const user = userEvent.setup()
    const onActivate = vi.fn()
    render(<Tree.Root label="Sources" nodes={nodes} onActivate={onActivate} />)

    await user.click(screen.getByText('Beta'))
    expect(onActivate).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'beta' }))
    expect(item('Beta')).toHaveFocus()

    await user.keyboard('{ArrowDown}{Enter}')
    expect(onActivate).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'gamma' }))
    expect(item('Gamma')).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{ArrowDown} ')
    expect(onActivate).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'gamma-one' }))

    await user.click(screen.getByText('Alpha'))
    expect(onActivate).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'alpha' }))
    expect(item(/Alpha/)).toHaveAttribute('aria-expanded', 'true')
    expect(onActivate).toHaveBeenCalledTimes(4)
  })

  it('test_controlled_expansion_reports_and_does_not_toggle_itself', async () => {
    const user = userEvent.setup()
    const onExpandedChange = vi.fn()
    render(
      <Tree.Root label="Sources" nodes={nodes} expanded={['gamma']} onExpandedChange={onExpandedChange} />,
    )

    expect(item('Gamma')).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByText('Alpha'))
    expect(onExpandedChange).toHaveBeenCalledWith(['gamma', 'alpha'])
    expect(item(/Alpha/)).toHaveAttribute('aria-expanded', 'false')
  })

  it('test_action_is_outside_name_and_fires_on_shift_enter_or_click', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    const onActivate = vi.fn()
    render(
      <Tree.Root
        label="Sources"
        nodes={nodes}
        onActivate={onActivate}
        renderAction={(node) => <Tree.Action label={`Use ${node.label}`} onClick={() => onAction(node.id)} />}
      />,
    )

    const beta = item('Beta')
    expect(beta).toHaveAttribute('aria-keyshortcuts', 'Shift+Enter')
    const action = screen.getByRole('button', { name: 'Use Beta' })
    expect(action).toHaveAttribute('tabindex', '-1')

    await user.tab()
    await user.keyboard('{Shift>}{Enter}{/Shift}')
    expect(onAction).toHaveBeenLastCalledWith('alpha')
    expect(onActivate).not.toHaveBeenCalled()

    await user.click(action)
    expect(onAction).toHaveBeenLastCalledWith('beta')
    expect(onActivate).not.toHaveBeenCalled()
  })

  it('test_selected_item_is_the_tab_stop_with_aria_selected', () => {
    render(<Tree.Root label="Sources" nodes={nodes} selected="beta" />)

    expect(item('Beta')).toHaveAttribute('aria-selected', 'true')
    expect(item('Beta')).toHaveAttribute('tabindex', '0')
    expect(item(/Alpha/)).toHaveAttribute('aria-selected', 'false')
  })

  it('test_long_labels_truncate_and_empty_nodes_render_nothing', () => {
    const long = 'x'.repeat(300)
    const { container, rerender } = render(
      <Tree.Root label="Sources" nodes={[{ id: 'l', label: long, title: long }]} />,
    )
    expect(screen.getByText(long)).toHaveClass('truncate')

    rerender(<Tree.Root label="Sources" nodes={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it.each(['light', 'dark'])('test_has_no_axe_violations_in_%s', async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const { container } = render(
      <Tree.Root
        label="Sources"
        nodes={nodes}
        selected="beta"
        defaultExpanded={['alpha']}
        renderAction={(node) => <Tree.Action label={`Use ${node.label}`} />}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
    document.documentElement.classList.remove('dark')
  })
})
