import Logo from './Logo.jsx'
import { FiArrowUp } from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container-xl footer-inner">
        <Logo withName />

        <button className="footer-top-btn icon-btn" onClick={scrollTop} aria-label="Back to top">
          <FiArrowUp size={17} />
        </button>

        <p className="footer-copy">
          <span className="footer-copy-shimmer">© {year} Sridhar R.</span> All rights reserved.
        </p>
      </div>
    </footer>
  )
}
