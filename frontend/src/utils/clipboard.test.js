import { afterEach, describe, expect, it, vi } from 'vitest'
import { copiarTexto } from './clipboard.js'

afterEach(() => {
  vi.restoreAllMocks()
  Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })
})

describe('copiarTexto', () => {
  it('usa a API de área de transferência quando disponível', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    expect(await copiarTexto('abc')).toBe(true)
    expect(writeText).toHaveBeenCalledWith('abc')
  })

  it('usa o plano B quando a API falha', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('negado'))
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    document.execCommand = vi.fn().mockReturnValue(true)
    expect(await copiarTexto('abc')).toBe(true)
    expect(document.execCommand).toHaveBeenCalledWith('copy')
  })

  it('devolve false quando nada funciona', async () => {
    document.execCommand = vi.fn().mockReturnValue(false)
    expect(await copiarTexto('abc')).toBe(false)
  })
})
