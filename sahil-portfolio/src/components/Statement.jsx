import { motion } from 'motion/react'

const lines = ['I DESIGN BRANDS', 'AND CAMPAIGNS —', 'THEN PUSH THEM', 'FURTHER WITH AI.']

export default function Statement() {
  return (
    <section className="statement-section">
      <span className="statement-mark" aria-hidden="true" />
      <motion.h2
        className="statement-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0 }}
        variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
      >
        {lines.map((line) => (
          <span className="line-mask" key={line}>
            <motion.span
              variants={{
                hidden: { y: '105%', opacity: 0 },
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
    </section>
  )
}
