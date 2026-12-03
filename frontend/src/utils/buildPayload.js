import { aceitaBody } from './httpMethods.js'
import { linhasParaObjeto } from './rows.js'
import { validarJson } from './validateJson.js'

/** Valida o formulário. Retorna { valido, erros: { url?, body? } }. */
export function validarFormulario(form) {
  const erros = {}
  const url = form.url.trim()

  if (!url) {
    erros.url = 'Informe a URL da API.'
  } else {
    try {
      const { protocol } = new URL(url)
      if (protocol !== 'http:' && protocol !== 'https:') {
        erros.url = 'A URL deve começar com http:// ou https://.'
      }
    } catch {
      erros.url = 'URL inválida. Exemplo: https://api.exemplo.com/usuarios'
    }
  }

  if (aceitaBody(form.method)) {
    const json = validarJson(form.body)
    if (!json.valido) erros.body = `JSON inválido: ${json.erro}`
  }

  return { valido: Object.keys(erros).length === 0, erros }
}

function montarAuth(auth) {
  switch (auth.type) {
    case 'bearer':
      return { type: 'bearer', token: auth.token }
    case 'basic':
      return { type: 'basic', user: auth.user, password: auth.password }
    default:
      return { type: 'none' }
  }
}

/**
 * Monta o payload enviado ao backend (POST /api/request).
 * Pressupõe que o formulário já foi validado.
 * O body só é enviado quando o método aceita body e há conteúdo.
 */
export function montarPayload(form) {
  let body = null
  if (aceitaBody(form.method)) {
    body = validarJson(form.body).valor
  }

  return {
    method: form.method,
    url: form.url.trim(),
    headers: linhasParaObjeto(form.headers),
    params: linhasParaObjeto(form.params),
    auth: montarAuth(form.auth),
    body,
  }
}
