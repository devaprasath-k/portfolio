import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import useScrollDirection from '../hooks/useScrollDirection.js'
import useActiveSection from '../hooks/useActiveSection.js'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar({ theme, toggleTheme }) {
  const { direction, scrolled } = useScrollDirection()
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id))
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNavClick(id) {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'is-glass' : ''} ${
          direction === 'down' && scrolled ? 'is-hidden' : ''
        }`}
      >
        <div className="container-xl navbar-inner">
          <Logo withName />

          <nav className="navbar-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`navbar-link ${active === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
                {active === item.id && (
                  <motion.span layoutId="nav-underline" className="navbar-underline" />
                )}
              </button>
            ))}
          </nav>

          <div className="navbar-actions">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              className={`navbar-burger ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button onClick={() => handleNavClick(item.id)}>{item.label}</button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
