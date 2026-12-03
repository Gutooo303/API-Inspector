import { montarPayload, validarFormulario } from './buildPayload.js'
import { novaLinha } from './rows.js'

function formulario(extra = {}) {
  return {
    method: 'GET',
    url: 'https://api.exemplo.com/usuarios',
    headers: [novaLinha()],
    params: [novaLinha()],
    auth: { type: 'none', token: '', user: '', password: '' },
    body: '',
    ...extra,
  }
}

describe('validarFormulario', () => {
  it('aprova um formulário básico', () => {
    expect(validarFormulario(formulario())).toEqual({ valido: true, erros: {} })
  })

  it('exige a URL', () => {
    const r = validarFormulario(formulario({ url: '  ' }))
    expect(r.valido).toBe(false)
    expect(r.erros.url).toMatch(/Informe/)
  })

  it('reprova URL malformada', () => {
    expect(validarFormulario(formulario({ url: 'api sem protocolo' })).erros.url).toMatch(/inválida/)
  })

  it('reprova protocolos que não sejam http ou https', () => {
    expect(validarFormulario(formulario({ url: 'ftp://servidor.com' })).erros.url).toMatch(/http/)
  })

  it('reprova body com JSON inválido quando o método aceita body', () => {
    const r = validarFormulario(formulario({ method: 'POST', body: '{"a":' }))
    expect(r.valido).toBe(false)
    expect(r.erros.body).toMatch(/JSON inválido/)
  })

  it('ignora o body quando o método não o aceita', () => {
    const r = validarFormulario(formulario({ method: 'GET', body: '{"a":' }))
    expect(r.valido).toBe(true)
  })

  it('aceita body vazio em POST', () => {
    expect(validarFormulario(formulario({ method: 'POST', body: '' })).valido).toBe(true)
  })
})

describe('montarPayload', () => {
  it('monta o payload no formato combinado', () => {
    const payload = montarPayload(
      formulario({
        method: 'POST',
        url: '  https://api.exemplo.com/pedidos  ',
        headers: [novaLinha('X-API-Key', 'abc'), novaLinha('', 'ignorado')],
        params: [novaLinha('page', '2')],
        auth: { type: 'bearer', token: 'tok', user: 'u', password: 'p' },
        body: '{"qtd": 2}',
      }),
    )
    expect(payload).toEqual({
      method: 'POST',
      url: 'https://api.exemplo.com/pedidos',
      headers: { 'X-API-Key': 'abc' },
      params: { page: '2' },
      auth: { type: 'bearer', token: 'tok' },
      body: { qtd: 2 },
    })
  })

  it('não envia body em GET, mesmo com texto digitado', () => {
    expect(montarPayload(formulario({ method: 'GET', body: '{"a":1}' })).body).toBeNull()
    expect(montarPayload(formulario({ method: 'HEAD', body: '{"a":1}' })).body).toBeNull()
  })

  it('envia body null em POST com body vazio', () => {
    expect(montarPayload(formulario({ method: 'POST', body: '' })).body).toBeNull()
  })

  it('envia body em DELETE quando preenchido', () => {
    expect(montarPayload(formulario({ method: 'DELETE', body: '{"motivo":"x"}' })).body).toEqual({ motivo: 'x' })
  })

  it('monta a auth basic e none', () => {
    const basic = montarPayload(formulario({ auth: { type: 'basic', token: 't', user: 'maria', password: 's' } }))
    expect(basic.auth).toEqual({ type: 'basic', user: 'maria', password: 's' })
    expect(montarPayload(formulario()).auth).toEqual({ type: 'none' })
  })
})
