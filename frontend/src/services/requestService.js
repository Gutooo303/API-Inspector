import api from './api.js'

export const ENDPOINT_REQUISICAO = '/api/request'

function falha(mensagem) {
  return {
    ok: false,
    status: null,
    headers: {},
    body: null,
    durationMs: null,
    error: mensagem,
  }
}

function mensagemDeErro(erro) {
  if (erro.response) {
    const dados = erro.response.data
    return (
      dados?.error ||
      dados?.message ||
      `O backend respondeu com o erro ${erro.response.status}.`
    )
  }
  if (erro.code === 'ECONNABORTED') {
    return 'O servidor não respondeu a tempo. Se for a primeira chamada do dia, ele pode estar acordando — aguarde alguns segundos e tente novamente.'
  }
  return 'Não foi possível conectar ao backend. Verifique se ele está em execução.'
}

/**
 * Envia a configuração ao backend e devolve sempre um resultado padronizado:
 * { ok, status, headers, body, durationMs, error }
 * Nunca lança exceção: falhas viram { ok: false, error }.
 */
export async function executarRequisicao(payload) {
  try {
    const { data } = await api.post(ENDPOINT_REQUISICAO, payload)

    if (!data || data.ok === false) {
      return falha(data?.error || 'O backend não conseguiu executar a requisição.')
    }

    return {
      ok: true,
      status: data.status ?? null,
      headers: data.headers ?? {},
      body: data.body ?? null,
      durationMs: data.durationMs ?? null,
      error: null,
    }
  } catch (erro) {
    return falha(mensagemDeErro(erro))
  }
}
