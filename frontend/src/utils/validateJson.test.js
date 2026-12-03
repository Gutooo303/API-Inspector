import { validarJson } from './validateJson.js'

describe('validarJson', () => {
  it('trata texto vazio como válido e sem body', () => {
    expect(validarJson('')).toMatchObject({ valido: true, vazio: true, valor: null })
    expect(validarJson('   \n ')).toMatchObject({ valido: true, vazio: true })
    expect(validarJson(undefined)).toMatchObject({ valido: true, vazio: true })
  })

  it('converte JSON válido em objeto', () => {
    const r = validarJson('{"a": 1, "b": [true, null]}')
    expect(r.valido).toBe(true)
    expect(r.vazio).toBe(false)
    expect(r.valor).toEqual({ a: 1, b: [true, null] })
  })

  it('aceita valores simples de JSON', () => {
    expect(validarJson('[1,2]').valor).toEqual([1, 2])
    expect(validarJson('0').valor).toBe(0)
  })

  it('reprova JSON inválido com mensagem de erro', () => {
    const r = validarJson('{"a": }')
    expect(r.valido).toBe(false)
    expect(r.erro).toBeTruthy()
  })
})
