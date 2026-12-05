export function textoBody(body) {
  if (body === null || body === undefined) return ''
  if (typeof body === 'string') return body
  return JSON.stringify(body, null, 2)
}

export function textoHeaders(headers = {}) {
  return Object.entries(headers)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
}

/** A resposta inteira em JSON: status, tempo, headers e body. */
export function textoResposta(resultado) {
  return JSON.stringify(
    {
      status: resultado.status,
      durationMs: resultado.durationMs,
      headers: resultado.headers ?? {},
      body: resultado.body ?? null,
    },
    null,
    2,
  )
}
