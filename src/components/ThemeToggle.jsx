import { FiSun, FiMoon } from 'react-icons/fi'
import './ThemeToggle.css'

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      aria-pressed={isDark}
    >
      <span className={`theme-toggle-thumb ${isDark ? '' : 'is-light'}`}>
        {isDark ? <FiMoon size={13} /> : <FiSun size={13} />}
      </span>
    </button>
  )
}
