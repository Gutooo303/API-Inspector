import { AlertTriangle } from 'lucide-react'
import Card from './Card.jsx'
import JsonViewer from './JsonViewer.jsx'
import StatusBadge from './StatusBadge.jsx'
import Table from './Table.jsx'

export default function ResponseViewer({ resultado }) {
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

      <Card title="Body">
        <JsonViewer body={resultado.body} />
      </Card>

      <Card title="Headers">
        <Table
          columns={['Header', 'Valor']}
          rows={headers}
          empty="A resposta não trouxe headers."
        />
      </Card>
    </div>
  )
}
