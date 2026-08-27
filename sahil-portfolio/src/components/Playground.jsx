import { motion } from 'motion/react'

const headingLines = ['THE PLAYGROUND', 'IS WARMING UP.']

const CATEGORIES = [
  'AI Visuals',
  'Poster Experiments',
  'Typography Studies',
  'Branding Explorations',
  '3D Experiments',
  'Photography',
  'Web Experiments',
]

export default function Playground() {
  return (
    <section id="playground" className="section playground-section">
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Playground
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

        <motion.p
          className="playground-note"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          A space outside client work — for visual experiments, AI-assisted
          studies and design ideas that don&rsquo;t need a case study.
          Coming soon.
        </motion.p>
      </div>

      <motion.ul
        className="playground-tags"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        {CATEGORIES.map((category) => (
          <li key={category}>{category}</li>
        ))}
      </motion.ul>
    </section>
  )
}
