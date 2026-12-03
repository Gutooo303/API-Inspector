import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card.jsx'
import HistoryList from '../components/HistoryList.jsx'
import RequestEditor from '../components/RequestEditor.jsx'
import useRequestForm from '../hooks/useRequestForm.js'
import useRequestHistory from '../hooks/useRequestHistory.js'
import { executarRequisicao } from '../services/requestService.js'
import { montarPayload, validarFormulario } from '../utils/buildPayload.js'

export default function Dashboard() {
  const navigate = useNavigate()
  const { form, setCampo, setAuth } = useRequestForm()
  const { urls, adicionar } = useRequestHistory()
  const [erros, setErros] = useState({})
  const [carregando, setCarregando] = useState(false)

  async function executar(formulario) {
    const { valido, erros: encontrados } = validarFormulario(formulario)
    setErros(encontrados)
    if (!valido || carregando) return

    const payload = montarPayload(formulario)
    setCarregando(true)
    const resultado = await executarRequisicao(payload)
    setCarregando(false)

    // Toda consulta executada entra no histórico, mesmo que tenha falhado.
    adicionar(payload.url)
    navigate('/response', {
      state: { resultado, consulta: { method: payload.method, url: payload.url } },
    })
  }

  // O botão do histórico reutiliza a configuração atual do editor, trocando só a URL.
  function executarNovamente(url) {
    setCampo('url', url)
    executar({ ...form, url })
  }

  return (
    <>
      <header className="page-head">
        <h1>Dashboard</h1>
        <p className="page-sub">Monte uma requisição e inspecione a resposta.</p>
      </header>

      <div className="dashboard-grid">
        <Card title="Requisição">
          <RequestEditor
            form={form}
            setCampo={setCampo}
            setAuth={setAuth}
            erros={erros}
            carregando={carregando}
            onSubmit={() => executar(form)}
          />
        </Card>

        <Card title="Últimas consultas">
          <HistoryList
            urls={urls}
            disabled={carregando}
            onRerun={executarNovamente}
          />
        </Card>
      </div>
    </>
  )
}
