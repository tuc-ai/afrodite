import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FC, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { ToggleGroup } from './index.tsx'

const Widths: FC<{ onValue?: (value: string) => void }> = ({ onValue }) => {
  const [value, setValue] = useState('6')
  return (
    <ToggleGroup.Root
      name="width"
      aria-label="Largura"
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onValue?.(next)
      }}
    >
      {['3', '4', '6', '8'].map((width) => (
        <ToggleGroup.Item key={width} value={width}>
          {width}
        </ToggleGroup.Item>
      ))}
      <ToggleGroup.Item value="12" disabled>
        12
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}

describe('ToggleGroup', () => {
  it('is a named radiogroup with the current value checked and a disabled item', () => {
    render(<Widths />)

    expect(screen.getByRole('radiogroup', { name: 'Largura' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: '6' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '3' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: '12' })).toBeDisabled()
  })

  it('selects by click and by arrow keys', async () => {
    const user = userEvent.setup()
    const onValue = vi.fn()
    render(<Widths onValue={onValue} />)

    await user.click(screen.getByText('4'))
    expect(onValue).toHaveBeenLastCalledWith('4')
    expect(screen.getByRole('radio', { name: '4' })).toBeChecked()

    await user.keyboard('{ArrowRight}')
    expect(onValue).toHaveBeenLastCalledWith('6')
    expect(screen.getByRole('radio', { name: '6' })).toHaveFocus()
  })

  it.each(['light', 'dark'] as const)('has no a11y violations in the %s theme', async (theme) => {
    const { container } = render(
      <div className={theme === 'dark' ? 'dark' : undefined}>
        <Widths />
      </div>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
