import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Home, Info, LayoutDashboard } from 'lucide-react'
import Brand from '../components/Brand.jsx'
import './AppLayout.css'

const links = [
  { to: '/', label: 'Início', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/about-us', label: 'Sobre', icon: Info },
]

export default function AppLayout() {
  const { pathname } = useLocation()

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <Brand />
        <nav className="app-nav" aria-label="Navegação principal">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `app-nav-link${isActive ? ' active' : ''}`
              }
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="app-main">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
