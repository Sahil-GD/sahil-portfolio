import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const STEPS = [
  { n: '01', title: 'Discover', text: 'Understanding the business and its audience.' },
  { n: '02', title: 'Concept', text: 'Exploring creative ideas and visual direction.' },
  { n: '03', title: 'Design', text: 'Creating strong, polished visual compositions.' },
  { n: '04', title: 'Deliver', text: 'Refining and delivering the final work.' },
]

const headingLines = ['FROM IDEA', 'TO IMPACT.']

export default function Process() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.4'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="section process-section" ref={sectionRef}>
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Process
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

      <div className="process-list">
        <span className="process-track">
          <motion.span className="process-track-fill" style={{ scaleY: lineScale }} />
        </span>

        {STEPS.map((step, i) => (
          <motion.div
            className="process-step"
            key={step.n}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="process-number">{step.n}</span>
            <div className="process-copy">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
