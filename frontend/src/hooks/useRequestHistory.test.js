import { act, renderHook } from '@testing-library/react'
import useRequestHistory, { CHAVE_HISTORICO, LIMITE_HISTORICO } from './useRequestHistory.js'

beforeEach(() => window.localStorage.clear())

describe('useRequestHistory', () => {
  it('começa vazio', () => {
    const { result } = renderHook(() => useRequestHistory())
    expect(result.current.urls).toEqual([])
  })

  it('adiciona a URL mais recente no topo', () => {
    const { result } = renderHook(() => useRequestHistory())
    act(() => result.current.adicionar('https://a.com'))
    act(() => result.current.adicionar('https://b.com'))
    expect(result.current.urls).toEqual(['https://b.com', 'https://a.com'])
  })

  it('não duplica: URL repetida sobe para o topo', () => {
    const { result } = renderHook(() => useRequestHistory())
    act(() => result.current.adicionar('https://a.com'))
    act(() => result.current.adicionar('https://b.com'))
    act(() => result.current.adicionar('https://a.com'))
    expect(result.current.urls).toEqual(['https://a.com', 'https://b.com'])
  })

  it('mantém no máximo 5 URLs', () => {
    const { result } = renderHook(() => useRequestHistory())
    for (let i = 1; i <= 7; i++) act(() => result.current.adicionar(`https://${i}.com`))
    expect(LIMITE_HISTORICO).toBe(5)
    expect(result.current.urls).toHaveLength(5)
    expect(result.current.urls[0]).toBe('https://7.com')
    expect(result.current.urls).not.toContain('https://1.com')
  })

  it('ignora URL vazia e remove espaços', () => {
    const { result } = renderHook(() => useRequestHistory())
    act(() => result.current.adicionar('   '))
    act(() => result.current.adicionar('  https://a.com  '))
    expect(result.current.urls).toEqual(['https://a.com'])
  })

  it('persiste no localStorage e recarrega', () => {
    const { result } = renderHook(() => useRequestHistory())
    act(() => result.current.adicionar('https://a.com'))
    expect(JSON.parse(window.localStorage.getItem(CHAVE_HISTORICO))).toEqual(['https://a.com'])
    const { result: outro } = renderHook(() => useRequestHistory())
    expect(outro.current.urls).toEqual(['https://a.com'])
  })

  it('descarta dados inválidos salvos antes', () => {
    window.localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(['ok', 3, null, '', 'https://b.com']))
    const { result } = renderHook(() => useRequestHistory())
    expect(result.current.urls).toEqual(['ok', 'https://b.com'])
    window.localStorage.setItem(CHAVE_HISTORICO, '"texto"')
    const { result: r2 } = renderHook(() => useRequestHistory())
    expect(r2.current.urls).toEqual([])
  })

  it('limpa o histórico', () => {
    const { result } = renderHook(() => useRequestHistory())
    act(() => result.current.adicionar('https://a.com'))
    act(() => result.current.limpar())
    expect(result.current.urls).toEqual([])
    expect(JSON.parse(window.localStorage.getItem(CHAVE_HISTORICO))).toEqual([])
  })
})
