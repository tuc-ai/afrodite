import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { TOAST_EXIT_MS } from './root.tsx'

describe('TOAST_EXIT_MS', () => {
  it('é a mesma duração do `animate-toast-out` no afrodite.css', () => {
    const css = readFileSync(resolve(import.meta.dirname, '../../../../../css/afrodite.css'), 'utf8')
    const utility = /@utility animate-toast-out\s*\{([^}]*)\}/.exec(css)?.[1] ?? ''
    expect(utility).toMatch(/var\(--duration-fast\)/)
    expect(css).toMatch(new RegExp(`--duration-fast:\\s*${TOAST_EXIT_MS}ms;`))
  })
})
