import { Code, ExternalLink, Layers, ShieldCheck } from 'lucide-react'
import Card from '../components/Card.jsx'
import './About.css'

export const URL_GITHUB = 'https://github.com/Gutooo303/API-Inspector'

const blocos = [
  {
    icon: Layers,
    titulo: 'Como funciona',
    texto:
      'Você monta a requisição no dashboard (método, parâmetros, headers, autenticação e body JSON). O frontend envia essa configuração ao backend, que executa a chamada e devolve status, tempo, headers e body para você inspecionar.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Privacidade',
    texto:
      'As respostas nunca são salvas. Apenas as 5 últimas URLs consultadas ficam guardadas no seu navegador (LocalStorage), sem métodos, headers ou credenciais.',
  },
  {
    icon: Code,
    titulo: 'Tecnologias',
    texto:
      'Frontend em React com Vite, React Router e Axios, hospedado na Vercel. Backend em Node.js com Express e PostgreSQL, hospedado no Render.',
  },
]

export default function About() {
  return (
    <div className="about">
      <header className="page-head">
        <h1>Sobre o API Inspector</h1>
        <p className="page-sub">
          Uma ferramenta para enviar requisições HTTP e inspecionar cada detalhe da resposta.
        </p>
      </header>

      <Card title="Resumo do projeto">
        <p className="about-resumo">
          O API Inspector nasceu para tornar o teste de APIs simples: sem instalar nada, você
          escolhe o método, configura a requisição e vê o resultado formatado, inclusive quando
          a API falha. As últimas consultas ficam à mão para repetir com um clique.
        </p>
      </Card>

      <div className="about-grid">
        {blocos.map(({ icon: Icon, titulo, texto }) => (
          <Card key={titulo}>
            <span className="about-icon">
              <Icon size={18} aria-hidden="true" />
            </span>
            <h2 className="about-titulo">{titulo}</h2>
            <p className="about-texto">{texto}</p>
          </Card>
        ))}
      </div>

      <Card title="Código-fonte">
        <p className="about-texto">
          O projeto é aberto. Veja o código, acompanhe as mudanças e contribua no GitHub.
        </p>
        <a
          className="btn btn-primary about-link"
          href={URL_GITHUB}
          target="_blank"
          rel="noopener noreferrer"
        >
          Gutooo303/API-Inspector
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </Card>
    </div>
  )
}
