import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ withName = false }) {
  return (
    <Link to="/" className="logo-mark" aria-label="Sridhar R — Home">
      <span className="logo-mark-icon">S</span>
      {withName && <span className="logo-mark-name">Sridhar R</span>}
    </Link>
  )
}
