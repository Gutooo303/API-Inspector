import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import BodyEditor from './BodyEditor.jsx'
import HistoryList from './HistoryList.jsx'
import JsonViewer from './JsonViewer.jsx'
import { formatarCorpo } from '../utils/formatBody.js'
import KeyValueEditor from './KeyValueEditor.jsx'
import ResponseViewer from './ResponseViewer.jsx'
import StatusBadge from './StatusBadge.jsx'
import { novaLinha } from '../utils/rows.js'

describe('StatusBadge', () => {
  it.each([
    [200, 'ok'],
    [301, 'info'],
    [404, 'err'],
    [500, 'err'],
  ])('status %i usa a classe %s', (status, classe) => {
    render(<StatusBadge status={status} />)
    expect(screen.getByTestId('status-badge')).toHaveClass(classe)
    expect(screen.getByText(String(status))).toBeInTheDocument()
  })

  it('mostra "sem status" quando não há status', () => {
    render(<StatusBadge status={null} />)
    expect(screen.getByText('sem status')).toBeInTheDocument()
  })
})

describe('BodyEditor', () => {
  it('fica desabilitado em GET e explica o motivo', () => {
    render(<BodyEditor method="GET" value="" onChange={() => {}} />)
    expect(screen.getByLabelText('Body (JSON)')).toBeDisabled()
    expect(screen.getByText(/GET não envia body/)).toBeInTheDocument()
  })

  it('fica habilitado em POST e avisa quando está vazio', () => {
    render(<BodyEditor method="POST" value="" onChange={() => {}} />)
    expect(screen.getByLabelText('Body (JSON)')).toBeEnabled()
    expect(screen.getByText(/body está vazio/)).toBeInTheDocument()
  })

  it('não avisa de body vazio em DELETE (body opcional)', () => {
    render(<BodyEditor method="DELETE" value="" onChange={() => {}} />)
    expect(screen.queryByText(/body está vazio/)).not.toBeInTheDocument()
  })

  it('mostra o erro de JSON no lugar do aviso', () => {
    render(<BodyEditor method="POST" value="{" error="JSON inválido: x" onChange={() => {}} />)
    expect(screen.getByRole('alert')).toHaveTextContent('JSON inválido: x')
    expect(screen.queryByText(/body está vazio/)).not.toBeInTheDocument()
  })

  it('mantém o texto digitado ao trocar o método para GET', () => {
    const { rerender } = render(<BodyEditor method="POST" value='{"a":1}' onChange={() => {}} />)
    rerender(<BodyEditor method="GET" value='{"a":1}' onChange={() => {}} />)
    expect(screen.getByLabelText('Body (JSON)')).toHaveValue('{"a":1}')
  })
})

describe('KeyValueEditor', () => {
  function Teste() {
    const [rows, setRows] = useState([novaLinha()])
    return <KeyValueEditor label="Header" rows={rows} onChange={setRows} />
  }

  it('adiciona, edita e remove linhas', async () => {
    const user = userEvent.setup()
    render(<Teste />)
    await user.type(screen.getByLabelText('Header - chave 1'), 'X-API-Key')
    await user.type(screen.getByLabelText('Header - valor 1'), 'abc')
    expect(screen.getByLabelText('Header - chave 1')).toHaveValue('X-API-Key')

    await user.click(screen.getByRole('button', { name: /Adicionar header/i }))
    expect(screen.getByLabelText('Header - chave 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remover Header 1' }))
    expect(screen.queryByLabelText('Header - chave 2')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Header - chave 1')).toHaveValue('')
  })

  it('sempre mantém ao menos uma linha', async () => {
    const user = userEvent.setup()
    render(<Teste />)
    await user.click(screen.getByRole('button', { name: 'Remover Header 1' }))
    expect(screen.getByLabelText('Header - chave 1')).toBeInTheDocument()
  })
})

describe('HistoryList', () => {
  it('mostra mensagem quando está vazio', () => {
    render(<HistoryList urls={[]} onRerun={() => {}} />)
    expect(screen.getByText(/Nenhuma consulta ainda/)).toBeInTheDocument()
  })

  it('chama onRerun ao clicar no botão ao lado da URL, e não na URL', async () => {
    const user = userEvent.setup()
    const onRerun = vi.fn()
    render(<HistoryList urls={['https://a.com', 'https://b.com']} onRerun={onRerun} />)

    await user.click(screen.getByText('https://a.com'))
    expect(onRerun).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Executar novamente https://b.com' }))
    expect(onRerun).toHaveBeenCalledWith('https://b.com')
  })

  it('desabilita os botões durante o carregamento', () => {
    render(<HistoryList urls={['https://a.com']} onRerun={() => {}} disabled />)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})

describe('JsonViewer', () => {
  it('formata JSON recebido como texto', () => {
    expect(formatarCorpo('{"a":1}')).toEqual({ texto: '{\n  "a": 1\n}', json: true })
  })
  it('formata objetos', () => {
    expect(formatarCorpo({ a: [1] }).json).toBe(true)
  })
  it('mantém texto que não é JSON', () => {
    expect(formatarCorpo('<html></html>')).toEqual({ texto: '<html></html>', json: false })
  })
  it('mostra aviso quando não há conteúdo', () => {
    render(<JsonViewer body={null} />)
    expect(screen.getByText(/não tem conteúdo/)).toBeInTheDocument()
  })
  it('mostra o conteúdo formatado', () => {
    const { container } = render(<JsonViewer body={{ nome: 'Maria', ativo: true }} />)
    expect(container.querySelector('.json-key')).toHaveTextContent('"nome":')
    expect(container.querySelector('.json-bool')).toHaveTextContent('true')
  })
})

describe('ResponseViewer', () => {
  it('mostra status, tempo e headers de uma resposta', () => {
    render(
      <ResponseViewer
        resultado={{ ok: true, status: 404, headers: { 'content-type': 'text/plain' }, body: 'nada', durationMs: 87, error: null }}
      />,
    )
    expect(screen.getByTestId('status-badge')).toHaveClass('err')
    expect(screen.getByText('87 ms')).toBeInTheDocument()
    expect(screen.getByText('content-type')).toBeInTheDocument()
    expect(screen.getByText('nada')).toBeInTheDocument()
  })

  it('mostra a mensagem de erro em falhas de conexão', () => {
    render(<ResponseViewer resultado={{ ok: false, status: null, headers: {}, body: null, durationMs: null, error: 'Sem conexão' }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Falha na consulta')
    expect(screen.getByRole('alert')).toHaveTextContent('Sem conexão')
    expect(screen.queryByTestId('status-badge')).not.toBeInTheDocument()
  })
})
