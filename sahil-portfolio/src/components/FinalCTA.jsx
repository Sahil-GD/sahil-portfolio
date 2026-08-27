import { motion } from 'motion/react'
import { ArrowUpRight, Globe, Mail, MessageCircle } from 'lucide-react'
import { scrollToSection } from '../lib/lenis'

const headingLines = ["LET'S MAKE IT", 'IMPOSSIBLE', 'TO IGNORE.']

const FOOTER_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Playground', href: '#playground' },
  { label: 'Contact', href: '#contact' },
]

const CONTACTS = [
  {
    label: 'WhatsApp',
    value: '+977 981 503 7751',
    href: 'https://wa.me/9779815037751',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'sthasahil1221@gmail.com',
    href: 'mailto:sthasahil1221@gmail.com',
    icon: Mail,
  },
  {
    label: 'Facebook',
    value: 'sahil.stha.3958',
    href: 'https://www.facebook.com/sahil.stha.3958/',
    icon: Globe,
  },
]

export default function FinalCTA() {
  return (
    <section id="contact" className="section cta-section">
      <div className="cta-inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Have an idea?
        </motion.p>

        <motion.h2
          className="cta-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {headingLines.map((line) => (
            <span className="line-mask" key={line}>
              <motion.span
                variants={{
                  hidden: { y: '115%', opacity: 0 },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <motion.a
          href="https://wa.me/9779815037751"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-large"
          data-cursor="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Start a Project
          <ArrowUpRight size={20} />
        </motion.a>

        <motion.div
          className="cta-contacts"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          {CONTACTS.map(({ label, value, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" data-cursor="button">
              <Icon size={18} />
              <span>
                <em>{label}</em>
                {value}
              </span>
            </a>
          ))}
        </motion.div>
      </div>

      <footer className="footer">
        <div className="footer-identity">
          <span>© {new Date().getFullYear()} Sahil Shrestha</span>
          <span>Graphic Designer &amp; AI Visual Creator</span>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(link.href)
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  )
}
