export default function AuthEditor({ auth, onChange }) {
  return (
    <div className="auth">
      <label className="field">
        <span className="field-label">Tipo</span>
        <select
          className="input"
          value={auth.type}
          onChange={(e) => onChange({ type: e.target.value })}
        >
          <option value="none">Sem autenticação</option>
          <option value="bearer">Bearer token</option>
          <option value="basic">Basic (usuário e senha)</option>
        </select>
      </label>

      {auth.type === 'bearer' && (
        <label className="field">
          <span className="field-label">Token</span>
          <input
            className="input mono"
            value={auth.token}
            placeholder="eyJhbGciOi..."
            autoComplete="off"
            onChange={(e) => onChange({ token: e.target.value })}
          />
        </label>
      )}

      {auth.type === 'basic' && (
        <>
          <label className="field">
            <span className="field-label">Usuário</span>
            <input
              className="input"
              value={auth.user}
              autoComplete="off"
              onChange={(e) => onChange({ user: e.target.value })}
            />
          </label>
          <label className="field">
            <span className="field-label">Senha</span>
            <input
              className="input"
              type="password"
              value={auth.password}
              autoComplete="off"
              onChange={(e) => onChange({ password: e.target.value })}
            />
          </label>
        </>
      )}
    </div>
  )
}
