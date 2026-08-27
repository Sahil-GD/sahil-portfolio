import { motion } from 'motion/react'

const GROUPS = [
  {
    label: 'Brand Identity',
    items: ['Art direction', 'Visual systems', 'Campaign design'],
  },
  {
    label: 'Digital',
    items: ['Web design', 'Creative direction', 'UI & visual systems'],
  },
  {
    label: 'AI + Visual',
    items: ['AI-assisted art direction', 'Image generation', 'Creative experimentation'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section capabilities-section">
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What I Do
        </motion.p>
        <h2 className="section-heading small">Capabilities</h2>
      </div>

      <div className="capabilities-grid">
        {GROUPS.map((group, i) => (
          <motion.div
            className="capability-group"
            key={group.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="capability-label">{group.label}</span>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
