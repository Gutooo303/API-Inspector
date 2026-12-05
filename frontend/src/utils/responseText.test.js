import { describe, expect, it } from 'vitest'
import { textoBody, textoHeaders, textoResposta } from './responseText.js'

describe('responseText', () => {
  it('formata o body como JSON identado ou devolve a string pura', () => {
    expect(textoBody({ a: 1 })).toBe('{\n  "a": 1\n}')
    expect(textoBody('texto')).toBe('texto')
    expect(textoBody(null)).toBe('')
  })

  it('formata headers como linhas "chave: valor"', () => {
    expect(textoHeaders({ a: '1', b: '2' })).toBe('a: 1\nb: 2')
  })

  it('monta a resposta completa', () => {
    const json = JSON.parse(
      textoResposta({ ok: true, status: 200, durationMs: 12, headers: { a: 'b' }, body: { x: 1 } }),
    )
    expect(json).toEqual({ status: 200, durationMs: 12, headers: { a: 'b' }, body: { x: 1 } })
  })
})
