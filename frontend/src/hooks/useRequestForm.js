import { useCallback, useState } from 'react'
import { novaLinha } from '../utils/rows.js'

function formularioInicial() {
  return {
    method: 'GET',
    url: '',
    headers: [novaLinha()],
    params: [novaLinha()],
    auth: { type: 'none', token: '', user: '', password: '' },
    body: '',
  }
}

/** Estado do editor de requisições. */
export default function useRequestForm() {
  const [form, setForm] = useState(formularioInicial)

  const setCampo = useCallback((campo, valor) => {
    setForm((atual) => ({ ...atual, [campo]: valor }))
  }, [])

  const setAuth = useCallback((parcial) => {
    setForm((atual) => ({ ...atual, auth: { ...atual.auth, ...parcial } }))
  }, [])

  return { form, setCampo, setAuth }
}
