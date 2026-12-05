import { AlertTriangle, Copy } from 'lucide-react'
import Card from './Card.jsx'
import JsonViewer from './JsonViewer.jsx'
import StatusBadge from './StatusBadge.jsx'
import Table from './Table.jsx'
import { copiarTexto } from '../utils/clipboard.js'
import { textoBody, textoHeaders } from '../utils/responseText.js'

function BotaoCopiar({ onClick }) {
  return (
    <button className="btn btn-ghost btn-copy" onClick={onClick} title="Copiar">
      <Copy size={14} aria-hidden="true" />
      Copiar
    </button>
  )
}

export default function ResponseViewer({ resultado, onCopiar }) {
  if (!resultado.ok) {
    return (
      <div className="error-box" role="alert">
        <AlertTriangle size={20} aria-hidden="true" />
        <div>
          <strong>Falha na consulta</strong>
          <p>{resultado.error}</p>
        </div>
      </div>
    )
  }

  const headers = Object.entries(resultado.headers ?? {}).map(([k, v]) => [
    k,
    String(v),
  ])

  async function copiar(texto, mensagem) {
    if (!texto) return
    const ok = await copiarTexto(texto)
    onCopiar?.(ok ? mensagem : 'Não foi possível copiar')
  }

  return (
    <div className="response">
      <div className="stats">
        <div className="stat">
          <span className="stat-label">Status</span>
          <StatusBadge status={resultado.status} />
        </div>
        <div className="stat">
          <span className="stat-label">Tempo</span>
          <span className="stat-value mono">
            {resultado.durationMs !== null ? `${resultado.durationMs} ms` : '—'}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Headers</span>
          <span className="stat-value mono">{headers.length}</span>
        </div>
      </div>

      <Card title="Body" actions={resultado.body != null && <BotaoCopiar onClick={() => copiar(textoBody(resultado.body), 'Body copiado')} />}>
        <JsonViewer body={resultado.body} />
      </Card>

      <Card title="Headers" actions={headers.length > 0 && <BotaoCopiar onClick={() => copiar(textoHeaders(resultado.headers), 'Headers copiados')} />}>
        <Table
          columns={['Header', 'Valor']}
          rows={headers}
          empty="A resposta não trouxe headers."
        />
      </Card>
    </div>
  )
}
