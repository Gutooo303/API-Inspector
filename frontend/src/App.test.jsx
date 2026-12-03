import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { CHAVE_HISTORICO } from './hooks/useRequestHistory.js'
import { executarRequisicao } from './services/requestService.js'

vi.mock('./services/requestService.js', () => ({ executarRequisicao: vi.fn() }))

function renderEm(rota, state) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: rota, state }]}>
      <App />
    </MemoryRouter>,
  )
}

const resultadoOk = {
  ok: true, status: 200, headers: { 'content-type': 'application/json' },
  body: { nome: 'Maria' }, durationMs: 42, error: null,
}

beforeEach(() => {
  window.localStorage.clear()
  vi.mocked(executarRequisicao).mockReset()
})

describe('Rotas', () => {
  it('mostra a landing page em /', () => {
    renderEm('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Teste e inspecione APIs/)
    expect(screen.getByRole('link', { name: /Começar agora/ })).toHaveAttribute('href', '/dashboard')
  })

  it('mostra o dashboard com o menu em /dashboard', () => {
    renderEm('/dashboard')
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()
  })

  it('redireciona rotas desconhecidas para /', () => {
    renderEm('/nao-existe')
    expect(screen.getByRole('link', { name: /Começar agora/ })).toBeInTheDocument()
  })
})

describe('/response', () => {
  it('redireciona para o dashboard quando não há consulta', () => {
    renderEm('/response')
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
  })

  it('mostra a resposta quando há consulta', () => {
    renderEm('/response', { resultado: resultadoOk, consulta: { method: 'GET', url: 'https://a.com' } })
    expect(screen.getByRole('heading', { name: 'Resposta' })).toBeInTheDocument()
    expect(screen.getByText('GET https://a.com')).toBeInTheDocument()
    expect(screen.getByTestId('status-badge')).toHaveTextContent('200')
  })

  it('mostra o erro quando a consulta falhou por conexão', () => {
    renderEm('/response', {
      resultado: { ok: false, status: null, headers: {}, body: null, durationMs: null, error: 'Sem conexão' },
      consulta: { method: 'GET', url: 'https://a.com' },
    })
    expect(screen.getByRole('alert')).toHaveTextContent('Sem conexão')
  })

  it('volta ao dashboard pelo botão "Nova consulta"', async () => {
    const user = userEvent.setup()
    renderEm('/response', { resultado: resultadoOk, consulta: { method: 'GET', url: 'https://a.com' } })
    await user.click(screen.getByRole('link', { name: /Nova consulta/ }))
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
  })
})

describe('Fluxo do dashboard', () => {
  it('valida a URL antes de executar', async () => {
    const user = userEvent.setup()
    renderEm('/dashboard')
    await user.click(screen.getByRole('button', { name: /Executar$/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/Informe a URL/)
    expect(executarRequisicao).not.toHaveBeenCalled()
  })

  it('executa a requisição, salva a URL e mostra a resposta', async () => {
    executarRequisicao.mockResolvedValue(resultadoOk)
    const user = userEvent.setup()
    renderEm('/dashboard')

    await user.type(screen.getByLabelText('URL da API'), 'https://api.exemplo.com/usuarios')
    await user.click(screen.getByRole('button', { name: /Executar$/ }))

    await waitFor(() => expect(screen.getByRole('heading', { name: 'Resposta' })).toBeInTheDocument())
    expect(executarRequisicao).toHaveBeenCalledWith({
      method: 'GET',
      url: 'https://api.exemplo.com/usuarios',
      headers: {},
      params: {},
      auth: { type: 'none' },
      body: null,
    })
    expect(JSON.parse(window.localStorage.getItem(CHAVE_HISTORICO))).toEqual(['https://api.exemplo.com/usuarios'])
  })

  it('envia headers, método e body JSON configurados', async () => {
    executarRequisicao.mockResolvedValue(resultadoOk)
    const user = userEvent.setup()
    renderEm('/dashboard')

    await user.selectOptions(screen.getByLabelText('Método HTTP'), 'POST')
    await user.type(screen.getByLabelText('URL da API'), 'https://api.exemplo.com/pedidos')
    await user.click(screen.getByRole('tab', { name: 'Headers' }))
    await user.type(screen.getByLabelText('Header - chave 1'), 'X-API-Key')
    await user.type(screen.getByLabelText('Header - valor 1'), 'abc')
    await user.click(screen.getByRole('tab', { name: 'Body' }))
    await user.click(screen.getByLabelText('Body (JSON)'))
    await user.paste('{"qtd": 2}')
    await user.click(screen.getByRole('button', { name: /Executar$/ }))

    await waitFor(() => expect(executarRequisicao).toHaveBeenCalled())
    expect(executarRequisicao.mock.calls[0][0]).toMatchObject({
      method: 'POST',
      headers: { 'X-API-Key': 'abc' },
      body: { qtd: 2 },
    })
  })

  it('não executa com JSON inválido e indica o erro no body', async () => {
    const user = userEvent.setup()
    renderEm('/dashboard')
    await user.selectOptions(screen.getByLabelText('Método HTTP'), 'POST')
    await user.type(screen.getByLabelText('URL da API'), 'https://a.com')
    await user.click(screen.getByRole('tab', { name: 'Body' }))
    await user.click(screen.getByLabelText('Body (JSON)'))
    await user.paste('{"a":')
    await user.click(screen.getByRole('button', { name: /Executar$/ }))

    expect(executarRequisicao).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(/JSON inválido/)
  })

  it('registra a URL e mostra o erro quando a consulta falha por conexão', async () => {
    executarRequisicao.mockResolvedValue({
      ok: false, status: null, headers: {}, body: null, durationMs: null, error: 'Sem conexão',
    })
    const user = userEvent.setup()
    renderEm('/dashboard')
    await user.type(screen.getByLabelText('URL da API'), 'https://fora-do-ar.com')
    await user.click(screen.getByRole('button', { name: /Executar$/ }))

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Sem conexão'))
    expect(JSON.parse(window.localStorage.getItem(CHAVE_HISTORICO))).toEqual(['https://fora-do-ar.com'])
  })

  it('o botão do histórico executa novamente a URL escolhida', async () => {
    window.localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(['https://a.com', 'https://b.com']))
    executarRequisicao.mockResolvedValue(resultadoOk)
    const user = userEvent.setup()
    renderEm('/dashboard')

    await user.click(screen.getByRole('button', { name: 'Executar novamente https://b.com' }))
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Resposta' })).toBeInTheDocument())
    expect(executarRequisicao.mock.calls[0][0].url).toBe('https://b.com')
    expect(JSON.parse(window.localStorage.getItem(CHAVE_HISTORICO))).toEqual(['https://b.com', 'https://a.com'])
  })
})
