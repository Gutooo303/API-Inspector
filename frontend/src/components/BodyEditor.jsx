import { AlertTriangle, Info } from 'lucide-react'
import { aceitaBody, esperaBody } from '../utils/httpMethods.js'

export default function BodyEditor({ method, value, onChange, error }) {
  const habilitado = aceitaBody(method)
  const vazio = !value.trim()

  return (
    <div className="body-editor">
      <textarea
        className={`input mono textarea${error ? ' input-error' : ''}`}
        aria-label="Body (JSON)"
        placeholder={'{\n  "nome": "Maria"\n}'}
        rows={8}
        spellCheck={false}
        disabled={!habilitado}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {!habilitado && (
        <p className="hint">
          <Info size={14} aria-hidden="true" />O método {method} não envia body.
        </p>
      )}
      {habilitado && error && (
        <p className="hint hint-error" role="alert">
          <AlertTriangle size={14} aria-hidden="true" />
          {error}
        </p>
      )}
      {habilitado && !error && vazio && esperaBody(method) && (
        <p className="hint hint-warn">
          <AlertTriangle size={14} aria-hidden="true" />O body está vazio para{' '}
          {method}. A requisição será enviada sem body.
        </p>
      )}
    </div>
  )
}
