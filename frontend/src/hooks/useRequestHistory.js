import { useCallback, useState } from 'react'
import { gravarJson, lerJson } from '../utils/storage.js'

export const CHAVE_HISTORICO = 'api-inspector:historico'
export const LIMITE_HISTORICO = 5

function carregar() {
  const salvo = lerJson(CHAVE_HISTORICO, [])
  if (!Array.isArray(salvo)) return []
  return salvo
    .filter((item) => typeof item === 'string' && item.trim())
    .slice(0, LIMITE_HISTORICO)
}

/** Histórico das últimas URLs consultadas, guardado no localStorage. */
export default function useRequestHistory() {
  const [urls, setUrls] = useState(carregar)

  const adicionar = useCallback((url) => {
    const limpa = String(url).trim()
    if (!limpa) return
    setUrls((atual) => {
      const proxima = [limpa, ...atual.filter((u) => u !== limpa)].slice(
        0,
        LIMITE_HISTORICO,
      )
      gravarJson(CHAVE_HISTORICO, proxima)
      return proxima
    })
  }, [])

  const limpar = useCallback(() => {
    gravarJson(CHAVE_HISTORICO, [])
    setUrls([])
  }, [])

  return { urls, adicionar, limpar }
}
