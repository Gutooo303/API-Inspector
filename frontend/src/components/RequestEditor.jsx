import { useState } from 'react'
import { Loader2, Play } from 'lucide-react'
import AuthEditor from './AuthEditor.jsx'
import BodyEditor from './BodyEditor.jsx'
import Button from './Button.jsx'
import KeyValueEditor from './KeyValueEditor.jsx'
import { METODOS } from '../utils/httpMethods.js'

const ABAS = [
  { id: 'params', rotulo: 'Parâmetros' },
  { id: 'headers', rotulo: 'Headers' },
  { id: 'auth', rotulo: 'Autenticação' },
  { id: 'body', rotulo: 'Body' },
]

export default function RequestEditor({
  form,
  setCampo,
  setAuth,
  erros,
  carregando,
  onSubmit,
}) {
  const [aba, setAba] = useState('params')

  function enviar(evento) {
    evento.preventDefault()
    onSubmit()
  }

  return (
    <form className="request-editor" onSubmit={enviar} noValidate>
      <div className="url-row">
        <select
          className="input method-select"
          aria-label="Método HTTP"
          value={form.method}
          onChange={(e) => setCampo('method', e.target.value)}
        >
          {METODOS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          className={`input mono url-input${erros.url ? ' input-error' : ''}`}
          aria-label="URL da API"
          placeholder="https://api.exemplo.com/usuarios"
          value={form.url}
          onChange={(e) => setCampo('url', e.target.value)}
        />
        <Button
          type="submit"
          variant="primary"
          icon={carregando ? Loader2 : Play}
          disabled={carregando}
          className={carregando ? 'is-loading' : ''}
        >
          {carregando ? 'Executando…' : 'Executar'}
        </Button>
      </div>
      {carregando && (
        <div className="progress" role="progressbar" aria-label="Executando requisição">
          <span />
        </div>
      )}
      {erros.url && (
        <p className="hint hint-error" role="alert">
          {erros.url}
        </p>
      )}

      <div className="tabs" role="tablist" aria-label="Configuração da requisição">
        {ABAS.map(({ id, rotulo }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`aba-${id}`}
            aria-selected={aba === id}
            aria-controls={`painel-${id}`}
            className={`tab${aba === id ? ' active' : ''}`}
            onClick={() => setAba(id)}
          >
            {rotulo}
            {id === 'body' && erros.body && <span className="tab-dot" />}
          </button>
        ))}
      </div>

      <div
        key={aba}
        className="tab-panel"
        role="tabpanel"
        id={`painel-${aba}`}
        aria-labelledby={`aba-${aba}`}
      >
        {aba === 'params' && (
          <KeyValueEditor
            label="Parâmetro"
            rows={form.params}
            onChange={(linhas) => setCampo('params', linhas)}
          />
        )}
        {aba === 'headers' && (
          <KeyValueEditor
            label="Header"
            rows={form.headers}
            keyPlaceholder="Content-Type"
            valuePlaceholder="application/json"
            onChange={(linhas) => setCampo('headers', linhas)}
          />
        )}
        {aba === 'auth' && <AuthEditor auth={form.auth} onChange={setAuth} />}
        {aba === 'body' && (
          <BodyEditor
            method={form.method}
            value={form.body}
            error={erros.body}
            onChange={(texto) => setCampo('body', texto)}
          />
        )}
      </div>
    </form>
  )
}
