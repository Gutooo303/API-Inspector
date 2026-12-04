import { useCallback, useEffect, useRef, useState } from 'react'

export const TOAST_DURACAO_MS = 2500

export function useToast() {
  const [estado, setEstado] = useState({ mensagem: '', visivel: false, saindo: false })
  const timerSaida = useRef(null)
  const timerFechar = useRef(null)

  const fechar = useCallback(() => {
    clearTimeout(timerFechar.current)
    clearTimeout(timerSaida.current)
    setEstado(e => ({ ...e, saindo: true }))
    timerSaida.current = setTimeout(
      () => setEstado({ mensagem: '', visivel: false, saindo: false }),
      280,
    )
  }, [])

  const mostrar = useCallback(
    mensagem => {
      clearTimeout(timerFechar.current)
      clearTimeout(timerSaida.current)
      setEstado({ mensagem, visivel: true, saindo: false })
      timerFechar.current = setTimeout(fechar, TOAST_DURACAO_MS)
    },
    [fechar],
  )

  useEffect(
    () => () => {
      clearTimeout(timerFechar.current)
      clearTimeout(timerSaida.current)
    },
    [],
  )

  return { toast: estado, mostrar, fechar }
}
