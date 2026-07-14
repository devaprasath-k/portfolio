import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import social from '../data/socialLinks.js'
import './Contact.css'

// EmailJS-only contact form — no backend. Create a free account at
// https://www.emailjs.com, then set these three values (Service ID,
// Template ID, Public Key) either directly below or via a .env file
// using import.meta.env.VITE_EMAILJS_* variables.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY
      })
      .then(() => {
        setStatus('success')
        formRef.current.reset()
        setTimeout(() => setStatus('idle'), 4000)
      })
      .catch(() => {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      })
  }

  return (
    <section id="contact" className="section contact">
      <div className="container-xl contact-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let's build something.</h2>
          <p className="section-subtitle">
            Open to full-time roles, internships, and interesting freelance work. Reach out any way that suits
            you.
          </p>

          <div className="contact-info-list">
            <a href={`mailto:${social.email}`} className="contact-info-row">
              <span className="icon-btn"><FiMail size={16} /></span>
              {social.email}
            </a>
            <a href={`tel:${social.phone.replace(/\s+/g, '')}`} className="contact-info-row">
              <span className="icon-btn"><FiPhone size={16} /></span>
              {social.phone}
            </a>
            <span className="contact-info-row">
              <span className="icon-btn"><FiMapPin size={16} /></span>
              {social.location}
            </span>
          </div>

          <div className="contact-social-row">
            <a className="icon-btn" href={social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={17} />
            </a>
            <a className="icon-btn" href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={17} />
            </a>
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          className="contact-form glass-panel"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-field-row">
            <div className="contact-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="user_name" type="text" required placeholder="Your name" />
            </div>
            <div className="contact-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="user_email" type="email" required placeholder="you@example.com" />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" required placeholder="What's this about?" />
          </div>

          <div className="contact-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required placeholder="Tell me a bit more..." />
          </div>

          <button className="btn-premium primary contact-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : <>Send Message <FiSend /></>}
          </button>

          {status === 'success' && <div className="contact-toast success">Message sent — I'll reply soon.</div>}
          {status === 'error' && (
            <div className="contact-toast error">Something went wrong. Please try again.</div>
          )}
        </motion.form>
      </div>
    </section>
  )
}
