import { gravarJson, lerJson } from './storage.js'

beforeEach(() => {
  window.localStorage.clear()
  vi.restoreAllMocks()
})

describe('storage', () => {
  it('grava e lê um valor', () => {
    expect(gravarJson('k', { a: 1 })).toBe(true)
    expect(lerJson('k', null)).toEqual({ a: 1 })
  })

  it('retorna o padrão quando a chave não existe', () => {
    expect(lerJson('inexistente', ['x'])).toEqual(['x'])
  })

  it('retorna o padrão quando o conteúdo é JSON inválido', () => {
    window.localStorage.setItem('k', '{quebrado')
    expect(lerJson('k', 'padrao')).toBe('padrao')
  })

  it('não lança erro quando o localStorage está indisponível', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('cheio')
    })
    expect(lerJson('k', 'padrao')).toBe('padrao')
    expect(gravarJson('k', 1)).toBe(false)
  })
})
