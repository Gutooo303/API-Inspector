import { formatarCorpo } from '../utils/formatBody.js'

const TOKEN =
  /("(?:\\.|[^"\\])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g

function destacar(texto) {
  const partes = []
  let ultimo = 0
  let chave = 0
  for (const m of texto.matchAll(TOKEN)) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    const token = m[0]
    let classe = 'num'
    if (token.startsWith('"')) classe = m[2] ? 'key' : 'str'
    else if (token === 'true' || token === 'false') classe = 'bool'
    else if (token === 'null') classe = 'null'
    partes.push(
      <span key={chave++} className={`json-${classe}`}>
        {token}
      </span>,
    )
    ultimo = m.index + token.length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return partes
}

export default function JsonViewer({ body }) {
  const { texto, json } = formatarCorpo(body)

  if (!texto) {
    return <p className="empty">A resposta não tem conteúdo.</p>
  }

  return <pre className="code">{json ? destacar(texto) : texto}</pre>
}
