import { motion } from 'motion/react'

const headingLines = ["I DON'T JUST", 'MAKE GRAPHICS.']

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-intro">
        <motion.div
          className="about-mark"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="about-numeral">01</span>
          <span className="about-numeral-label">About</span>
        </motion.div>

        <motion.h2
          className="about-heading"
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
                    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </div>

      <motion.p
        className="about-role"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        Sahil Shrestha <span>— Graphic Designer &amp; AI Visual Creator</span>
      </motion.p>

      <div className="about-copy">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          I create visual experiences designed to make businesses look
          professional, attract attention and communicate their message
          clearly.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          As a Graphic Designer &amp; AI Visual Creator, I combine design,
          creative direction and modern AI tools to explore bold visual
          ideas and turn them into high-impact marketing content.
        </motion.p>
      </div>
    </section>
  )
}
