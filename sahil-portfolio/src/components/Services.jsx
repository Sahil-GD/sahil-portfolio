import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const SERVICES = [
  { n: '01', title: 'Social Media Design' },
  { n: '02', title: 'Advertising Creatives' },
  { n: '03', title: 'Brand Identity' },
  { n: '04', title: 'Product Promotion' },
  { n: '05', title: 'AI Visual Creation' },
  { n: '06', title: 'Marketing Design' },
]

export default function Services() {
  return (
    <section id="services" className="section services-section">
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
        <h2 className="section-heading small">Services</h2>
      </div>

      <div className="services-list">
        {SERVICES.map((service, i) => (
          <motion.div
            className="service-row"
            key={service.n}
            data-cursor="button"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="service-number">{service.n}</span>
            <span className="service-title">{service.title}</span>
            <span className="service-arrow">
              <ArrowUpRight size={26} />
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
