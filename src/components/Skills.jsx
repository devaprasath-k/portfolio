import { motion } from 'framer-motion'
import skills from '../data/skills.js'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="skills-heading"
        >
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Tools I reach for.</h2>
          <p className="section-subtitle">
            A working toolkit built through real projects — frontend, backend, databases, and the tools that
            keep it all moving.
          </p>
        </motion.div>

        <div className="skills-bento">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              className={`skill-card skill-card-${(gi % 3) + 1}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-card-items">
                {group.items.map((item) => (
                  <div key={item.name} className="skill-item">
                    <div className="skill-item-head">
                      <span>{item.name}</span>
                      <span className="skill-item-level">{item.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
