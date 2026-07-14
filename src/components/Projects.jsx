import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowUpRight } from 'react-icons/fi'
import projects from '../data/projects.js'
import ProjectModal from './ProjectModal.jsx'
import './Projects.css'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="section projects">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="skills-heading"
        >
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected work.</h2>
          <p className="section-subtitle">
            A handful of projects that show how I approach problems end to end — product thinking, interface,
            and engineering.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="project-card-image" onClick={() => setActiveProject(project)}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-card-overlay">
                  <span>View Details <FiArrowUpRight /></span>
                </div>
              </div>

              <div className="project-card-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-card-tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-card-links">
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub repository">
                    <FiGithub /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                    <FiExternalLink /> Live Demo
                  </a>
                  <button onClick={() => setActiveProject(project)}>Details</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
