import { motion } from 'motion/react'

const headingLines = ["I DON'T JUST", 'MAKE GRAPHICS.']

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        <motion.div
          className="about-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>01</span>
          <span>About</span>
        </motion.div>

        <h2 className="about-heading">
          {headingLines.map((line, i) => (
            <span className="line-mask" key={line}>
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
                transition={{ duration: 0.85, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <div className="about-copy">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            I create visual experiences designed to make businesses look
            professional, attract attention and communicate their message
            clearly.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            As a Graphic Designer &amp; AI Visual Creator, I combine design,
            creative direction and modern AI tools to explore bold visual
            ideas and turn them into high-impact marketing content.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
