/** Converte o body (string ou objeto) em texto formatado. */
export function formatarCorpo(body) {
  if (body === null || body === undefined || body === '') {
    return { texto: '', json: false }
  }
  if (typeof body === 'string') {
    try {
      return { texto: JSON.stringify(JSON.parse(body), null, 2), json: true }
    } catch {
      return { texto: body, json: false }
    }
  }
  return { texto: JSON.stringify(body, null, 2), json: true }
}
