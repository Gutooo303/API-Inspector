import { X } from 'lucide-react'
import { TOAST_DURACAO_MS } from '../hooks/useToast.js'

export default function Toast({ mensagem, visivel, saindo, fechar }) {
  if (!visivel) return null

  return (
    <div
      className={`toast${saindo ? ' toast--saindo' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="toast-corpo">
        <span className="toast-mensagem">{mensagem}</span>
        <button className="toast-fechar" onClick={fechar} aria-label="Fechar notificação">
          <X size={13} aria-hidden="true" />
        </button>
      </div>
      <div
        className="toast-progresso"
        style={{ '--toast-dur': `${TOAST_DURACAO_MS}ms` }}
        aria-hidden="true"
      />
    </div>
  )
}
