import { Link, useLocation } from 'react-router-dom'
import '../css/Header.css'

const navLinks = [
  { to: '/',          label: '🏠 Inicio'    },
  { to: '/menu',      label: '🍬 Menú'      },
  { to: '/carrito',   label: '🛒 Carrito'   },
  { to: '/nosotros',  label: '💖 Nosotros'  },
  { to: '/licencias', label: '📜 Licencias' },
]

export default function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">🍭</span>
          <span className="logo-text">Dulce Nob</span>
        </Link>

        {/* Nav */}
        <nav className="nav">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
              <span className="nav-underline" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
