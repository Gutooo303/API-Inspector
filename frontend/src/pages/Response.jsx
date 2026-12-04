import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ResponseViewer from '../components/ResponseViewer.jsx'
import Toast from '../components/Toast.jsx'
import { useToast } from '../hooks/useToast.js'

export default function Response() {
  const location = useLocation()
  const navigate = useNavigate()
  const { toast, mostrar, fechar } = useToast()

  // A resposta só existe em memória: vem da navegação e não é guardada em lugar nenhum.
  const [dados] = useState(() => location.state ?? null)

  // Limpa o estado do histórico do navegador para que recarregar a página
  // volte ao dashboard, já que não há consulta salva.
  useEffect(() => {
    if (location.state) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])

  if (!dados?.resultado) {
    return <Navigate to="/dashboard" replace />
  }

  const { resultado, consulta } = dados

  return (
    <>
      <header className="page-head">
        <h1>Resposta</h1>
        {consulta && (
          <p className="page-sub mono">
            {consulta.method} {consulta.url}
          </p>
        )}
      </header>

      <ResponseViewer resultado={resultado} onCopiar={mostrar} />

      <div className="page-actions">
        <Link className="btn btn-primary" to="/dashboard">
          <ArrowLeft size={16} aria-hidden="true" />
          Nova consulta
        </Link>
      </div>

      <Toast {...toast} fechar={fechar} />
    </>
  )
}
