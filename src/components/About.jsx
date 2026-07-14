import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiBookOpen, FiBriefcase } from 'react-icons/fi'
import profile from '../data/profile.js'
import './About.css'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container-xl about-grid">
        <motion.div
          className="about-image-col"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-image-frame">
            <img src={profile.profileImage} alt={profile.name} loading="lazy" />
          </div>
        </motion.div>

        <motion.div
          className="about-content-col"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span className="section-eyebrow" variants={fadeUp}>
            About Me
          </motion.span>
          <motion.h2 className="section-title" variants={fadeUp}>
            A little about how I build.
          </motion.h2>

          {profile.bio.map((p, i) => (
            <motion.p key={i} className="about-paragraph" variants={fadeUp}>
              {p}
            </motion.p>
          ))}

          <motion.div className="about-info-grid" variants={fadeUp}>
            <div className="about-info-item">
              <FiMail /> <span>{profile.email}</span>
            </div>
            <div className="about-info-item">
              <FiPhone /> <span>{profile.phone}</span>
            </div>
            <div className="about-info-item">
              <FiMapPin /> <span>{profile.location}</span>
            </div>
            <div className="about-info-item">
              <FiBookOpen /> <span>{profile.education[0].degree}</span>
            </div>
            <div className="about-info-item">
              <FiBriefcase /> <span>{profile.experience[0].role}</span>
            </div>
          </motion.div>

          <motion.div className="about-stats" variants={fadeUp}>
            {profile.stats.map((s) => (
              <div key={s.label} className="about-stat">
                <span className="about-stat-value gradient-text">{s.value}</span>
                <span className="about-stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
