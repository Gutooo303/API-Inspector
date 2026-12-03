/** Lê um JSON do localStorage. Retorna `padrao` se faltar, estiver inválido ou o storage falhar. */
export function lerJson(chave, padrao) {
  try {
    const bruto = window.localStorage.getItem(chave)
    return bruto === null ? padrao : JSON.parse(bruto)
  } catch {
    return padrao
  }
}

/** Grava um JSON no localStorage. Retorna false se não foi possível gravar. */
export function gravarJson(chave, valor) {
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor))
    return true
  } catch {
    return false
  }
}
