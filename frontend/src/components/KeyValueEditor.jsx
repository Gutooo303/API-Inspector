import { Plus, X } from 'lucide-react'
import Button from './Button.jsx'
import { novaLinha } from '../utils/rows.js'

export default function KeyValueEditor({
  label,
  rows,
  onChange,
  keyPlaceholder = 'chave',
  valuePlaceholder = 'valor',
}) {
  function atualizar(id, campo, valor) {
    onChange(rows.map((l) => (l.id === id ? { ...l, [campo]: valor } : l)))
  }

  function remover(id) {
    const restantes = rows.filter((l) => l.id !== id)
    onChange(restantes.length ? restantes : [novaLinha()])
  }

  return (
    <div className="kv">
      {rows.map((linha, i) => (
        <div className="kv-row" key={linha.id}>
          <input
            className="input mono"
            aria-label={`${label} - chave ${i + 1}`}
            placeholder={keyPlaceholder}
            value={linha.chave}
            onChange={(e) => atualizar(linha.id, 'chave', e.target.value)}
          />
          <input
            className="input mono"
            aria-label={`${label} - valor ${i + 1}`}
            placeholder={valuePlaceholder}
            value={linha.valor}
            onChange={(e) => atualizar(linha.id, 'valor', e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            aria-label={`Remover ${label} ${i + 1}`}
            onClick={() => remover(linha.id)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
      <Button
        variant="ghost"
        icon={Plus}
        onClick={() => onChange([...rows, novaLinha()])}
      >
        Adicionar {label.toLowerCase()}
      </Button>
    </div>
  )
}
