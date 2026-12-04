import { executarRequisicao, ENDPOINT_REQUISICAO } from './requestService.js'

// Função simples (em vez de vi.fn) para controlar respostas e rejeições do Axios.
const mock = vi.hoisted(() => ({ impl: null, chamadas: [] }))
vi.mock('./api.js', () => ({
  default: {
    post: (...args) => {
      mock.chamadas.push(args)
      return mock.impl(...args)
    },
  },
}))

const responde = (data) => {
  mock.impl = () => Promise.resolve({ data })
}
const rejeita = (erro) => {
  mock.impl = () => Promise.reject(erro)
}

const payload = { method: 'GET', url: 'https://x.com', headers: {}, params: {}, auth: { type: 'none' }, body: null }

beforeEach(() => {
  mock.impl = null
  mock.chamadas = []
})

describe('executarRequisicao', () => {
  it('envia o payload para POST /api/request', async () => {
    responde({ status: 200 })
    await executarRequisicao(payload)
    expect(mock.chamadas).toEqual([[ENDPOINT_REQUISICAO, payload]])
    expect(ENDPOINT_REQUISICAO).toBe('/api/request')
  })

  it('padroniza uma resposta de sucesso', async () => {
    responde({ status: 201, headers: { a: 'b' }, body: { id: 1 }, durationMs: 118 })
    expect(await executarRequisicao(payload)).toEqual({
      ok: true, status: 201, headers: { a: 'b' }, body: { id: 1 }, durationMs: 118, error: null,
    })
  })

  it('preenche valores ausentes com padrões', async () => {
    responde({ status: 204 })
    expect(await executarRequisicao(payload)).toEqual({
      ok: true, status: 204, headers: {}, body: null, durationMs: null, error: null,
    })
  })

  it('mantém uma resposta HTTP de erro (500) como resposta normal', async () => {
    responde({ status: 500, headers: {}, body: 'erro', durationMs: 412 })
    const r = await executarRequisicao(payload)
    expect(r.ok).toBe(true)
    expect(r.status).toBe(500)
  })

  it('trata ok:false do backend como falha', async () => {
    responde({ ok: false, error: 'DNS não encontrado' })
    const r = await executarRequisicao(payload)
    expect(r).toMatchObject({ ok: false, status: null, error: 'DNS não encontrado' })
  })

  it('usa a mensagem de erro enviada pelo backend', async () => {
    rejeita({ response: { status: 400, data: { error: 'URL obrigatória' } } })
    expect((await executarRequisicao(payload)).error).toBe('URL obrigatória')
  })

  it('gera mensagem quando o backend responde erro sem texto', async () => {
    rejeita({ response: { status: 502, data: null } })
    expect((await executarRequisicao(payload)).error).toMatch(/502/)
  })

  it('informa falha de conexão com o backend', async () => {
    rejeita(new Error('Network Error'))
    const r = await executarRequisicao(payload)
    expect(r.ok).toBe(false)
    expect(r.error).toMatch(/conectar ao backend/)
  })

  it('informa tempo esgotado', async () => {
    rejeita({ code: 'ECONNABORTED' })
    expect((await executarRequisicao(payload)).error).toMatch(/não respondeu a tempo/)
  })
})
