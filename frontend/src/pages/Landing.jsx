import { Link } from 'react-router-dom'
import { ArrowRight, History, SlidersHorizontal, Zap } from 'lucide-react'
import Brand from '../components/Brand.jsx'
import './Landing.css'

const recursos = [
  {
    icon: SlidersHorizontal,
    titulo: 'Monte a requisição',
    texto: 'Escolha o método, parâmetros, headers, autenticação e body JSON em um só lugar.',
  },
  {
    icon: Zap,
    titulo: 'Inspecione a resposta',
    texto: 'Veja status, tempo, headers e o body formatado, inclusive quando a API falha.',
  },
  {
    icon: History,
    titulo: 'Repita em um clique',
    texto: 'As últimas URLs consultadas ficam à mão para executar novamente.',
  },
]

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <Brand />
        <div className="landing-nav">
          <Link className="btn btn-ghost" to="/about-us">
            Sobre
          </Link>
          <Link className="btn btn-secondary" to="/dashboard">
            Abrir dashboard
          </Link>
        </div>
      </header>

      <main className="landing-main">
        <section className="hero">
          <span className="badge ok">para quem desenvolve APIs</span>
          <h1>Teste e inspecione APIs sem complicação.</h1>
          <p className="hero-sub">
            Envie requisições HTTP, confira cada detalhe da resposta e repita
            consultas com um clique.
          </p>
          <Link className="btn btn-primary btn-lg" to="/dashboard">
            Começar agora
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section className="features" aria-label="Recursos">
          {recursos.map(({ icon: Icon, titulo, texto }, i) => (
            <article className="card feature" key={titulo} style={{ '--i': i }}>
              <span className="feature-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h2>{titulo}</h2>
              <p>{texto}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="landing-footer">API Inspector</footer>
    </div>
  )
}
