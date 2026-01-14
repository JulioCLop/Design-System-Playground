import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home'
import { Tokens } from './pages/Tokens'
import { Components } from './pages/Components'
import { Examples } from './pages/Examples'
import { Accessibility } from './pages/Accessibility'

function Navigation() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const isActive = (path) => location.pathname === path

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="ds-nav" role="navigation" aria-label="Main navigation">
      <div className="ds-nav-container">
        <Link to="/" className="ds-nav-brand" onClick={closeMobileMenu}>
          <span className="ds-nav-brand-icon">🎨</span>
          <span className="ds-nav-brand-text">Design System</span>
        </Link>
        <button
          className="ds-nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={toggleMobileMenu}
        >
          <span className="ds-nav-toggle-icon">{isMobileMenuOpen ? '✕' : '☰'}</span>
        </button>
        <ul className={`ds-nav-list ${isMobileMenuOpen ? 'ds-nav-list--open' : ''}`}>
          <li>
            <Link
              to="/"
              className={`ds-nav-link ${isActive('/') ? 'ds-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/tokens"
              className={`ds-nav-link ${isActive('/tokens') ? 'ds-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              Tokens
            </Link>
          </li>
          <li>
            <Link
              to="/components"
              className={`ds-nav-link ${isActive('/components') ? 'ds-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              Components
            </Link>
          </li>
          <li>
            <Link
              to="/examples"
              className={`ds-nav-link ${isActive('/examples') ? 'ds-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              Examples
            </Link>
          </li>
          <li>
            <Link
              to="/accessibility"
              className={`ds-nav-link ${isActive('/accessibility') ? 'ds-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              Accessibility
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

function App() {
  return (
    <Router>
      <div className="ds-app">
        <Navigation />
        <main className="ds-main" role="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tokens" element={<Tokens />} />
            <Route path="/components" element={<Components />} />
            <Route path="/examples" element={<Examples />} />
            <Route path="/accessibility" element={<Accessibility />} />
          </Routes>
        </main>
        <footer className="ds-footer">
          <p>Design System Playground • Built with accessibility in mind</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
