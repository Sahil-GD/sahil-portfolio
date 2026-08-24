import { motion } from 'motion/react'
import { projects } from '../data/projects'

const headingLines = ['DESIGNED', 'TO GET', 'ATTENTION.']

function WorkItem({ project, index, onOpen }) {
  return (
    <motion.button
      type="button"
      className="work-item"
      style={{ gridColumn: `span ${project.gridSpan}`, aspectRatio: project.ratio }}
      onClick={() => onOpen(project)}
      data-cursor="view"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className={`work-item-media${project.cover.fit === 'contain' ? ' is-contain' : ''}`}>
        <img src={project.cover.src} alt={project.name} loading="lazy" />
      </span>
      <span className="work-item-info">
        <span className="work-item-name">{project.name}</span>
        <span className="work-item-category">{project.category}</span>
      </span>
      <span className="work-item-index">{String(index + 1).padStart(2, '0')}</span>
    </motion.button>
  )
}

export default function SelectedWork({ onOpenProject }) {
  return (
    <section id="work" className="section work-section">
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Selected Work
        </motion.p>

        <motion.h2
          className="section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {headingLines.map((line) => (
            <span className="line-mask" key={line}>
              <motion.span
                variants={{
                  hidden: { y: '110%', opacity: 0 },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </div>

      <div className="work-grid">
        {projects.map((project, index) => (
          <WorkItem
            key={project.slug}
            project={project}
            index={index}
            onOpen={onOpenProject}
          />
        ))}
      </div>
    </section>
  )
}
