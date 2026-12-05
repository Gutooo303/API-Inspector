import { Copy, RefreshCw } from 'lucide-react'

export default function HistoryList({ urls, onRerun, onCopy, disabled }) {
  if (urls.length === 0) {
    return (
      <p className="empty">
        Nenhuma consulta ainda. As últimas URLs consultadas aparecem aqui.
      </p>
    )
  }

  return (
    <ul className="history">
      {urls.map((url, i) => (
        <li className="history-item" key={url} style={{ '--i': i }}>
          <span className="history-url mono" title={url}>
            {url}
          </span>
          {onCopy && (
            <button
              type="button"
              className="icon-btn icon-btn-static"
              aria-label={`Copiar ${url}`}
              title="Copiar URL"
              onClick={() => onCopy(url)}
            >
              <Copy size={16} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label={`Executar novamente ${url}`}
            title="Executar novamente"
            disabled={disabled}
            onClick={() => onRerun(url)}
          >
            <RefreshCw size={16} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  )
}
