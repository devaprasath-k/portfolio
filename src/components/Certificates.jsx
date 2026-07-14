import { motion } from 'framer-motion'
import { FiExternalLink, FiDownload, FiAward } from 'react-icons/fi'
import certificates from '../data/certificates.js'
import './Certificates.css'

export default function Certificates() {
  return (
    <section id="certificates" className="section certificates">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="skills-heading"
        >
          <span className="section-eyebrow">Certificates</span>
          <h2 className="section-title">Credentials & training.</h2>
          <p className="section-subtitle">A timeline of courses and programs that shaped how I build.</p>
        </motion.div>

        <div className="cert-timeline">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.credentialId}
              className="cert-timeline-row"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="cert-timeline-marker">
                <FiAward />
              </div>

              <div className="cert-card">
                <div className="cert-card-image">
                  <img src={cert.image} alt={cert.title} loading="lazy" />
                </div>
                <div className="cert-card-body">
                  <h3>{cert.title}</h3>
                  <p className="cert-card-issuer">{cert.issuer}</p>
                  <p className="cert-card-meta">
                    {cert.issueDate} &middot; ID: {cert.credentialId}
                  </p>
                  <div className="cert-card-actions">
                    <a href={cert.credentialURL} target="_blank" rel="noreferrer" className="btn-premium outline">
                      <FiExternalLink /> View
                    </a>
                    <a href={cert.image} download className="btn-premium outline">
                      <FiDownload /> Download
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
