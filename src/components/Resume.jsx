import { motion } from 'framer-motion'
import { FiEye, FiDownload } from 'react-icons/fi'
import profile from '../data/profile.js'
import './Resume.css'

export default function Resume() {
  return (
    <section id="resume" className="section resume">
      <div className="container-xl resume-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Resume</span>
          <h2 className="section-title">My full story, on paper.</h2>
          <p className="section-subtitle">
            Preview it right here, or download a copy to keep for your own review.
          </p>

          <div className="resume-actions">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="btn-premium outline"
            >
              <FiEye /> Preview Resume
            </a>
            <a href={profile.resumePath} download className="btn-premium primary">
              <FiDownload /> Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="resume-viewer glass-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <iframe src={profile.resumePath} title="Resume preview" />
        </motion.div>
      </div>
    </section>
  )
}
