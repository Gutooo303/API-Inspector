import { aceitaBody, esperaBody, METODOS } from './httpMethods.js'

describe('aceitaBody', () => {
  it.each(['POST', 'PUT', 'PATCH', 'DELETE'])('%s aceita body', (m) => {
    expect(aceitaBody(m)).toBe(true)
  })
  it.each(['GET', 'HEAD'])('%s não aceita body', (m) => {
    expect(aceitaBody(m)).toBe(false)
  })
  it('ignora diferença entre maiúsculas e minúsculas', () => {
    expect(aceitaBody('post')).toBe(true)
    expect(aceitaBody('get')).toBe(false)
  })
})

describe('esperaBody', () => {
  it('POST, PUT e PATCH esperam body; DELETE não', () => {
    expect(esperaBody('POST')).toBe(true)
    expect(esperaBody('PUT')).toBe(true)
    expect(esperaBody('PATCH')).toBe(true)
    expect(esperaBody('DELETE')).toBe(false)
    expect(esperaBody('GET')).toBe(false)
  })
})

describe('METODOS', () => {
  it('lista os métodos suportados', () => {
    expect(METODOS).toEqual(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'])
  })
})
