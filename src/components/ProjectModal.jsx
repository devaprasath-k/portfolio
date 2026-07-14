import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiGithub, FiExternalLink } from 'react-icons/fi'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="project-modal-close" onClick={onClose} aria-label="Close">
              <FiX size={20} />
            </button>

            <div className="project-modal-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-modal-body">
              <h3>{project.title}</h3>

              <div className="project-card-tech" style={{ margin: '10px 0 20px' }}>
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="project-modal-section">
                <h4>Overview</h4>
                <p>{project.overview}</p>
              </div>
              <div className="project-modal-section">
                <h4>Architecture</h4>
                <p>{project.architecture}</p>
              </div>
              <div className="project-modal-section">
                <h4>Key Features</h4>
                <ul>
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="project-modal-section">
                <h4>Challenges</h4>
                <p>{project.challenges}</p>
              </div>
              <div className="project-modal-section">
                <h4>Future Scope</h4>
                <p>{project.future}</p>
              </div>

              <div className="project-modal-actions">
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-premium outline">
                  <FiGithub /> View Code
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn-premium primary">
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
