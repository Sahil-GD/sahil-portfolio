import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { scrollToSection } from '../lib/lenis'
import { useIsDesktop } from '../lib/useMediaQuery'

const lineVariants = {
  hidden: { y: '115%', opacity: 0, filter: 'blur(14px)' },
  visible: (i) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.95, delay: 0.55 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

// Curated for maximum first-impression impact: 4 different industries,
// strongest color/typography/composition. Deliberately excludes
// Dulal Construction (flat logo mark, low collage energy) and
// Q&U Furniture (industry overlap with Himalayan Interior).
// Each slot's aspect-ratio matches its image's true proportions exactly,
// so the collage layers real work with zero forced cropping.
const find = (slug) => projects.find((p) => p.slug === slug)

const collage = [
  { project: find('himalayan-interior'), className: 'collage-a', depth: 16 },
  { project: find('vato-shop'), className: 'collage-b', depth: 30 },
  { project: find('namaste-cafe'), className: 'collage-d', depth: 22 },
  { project: find('hello-mobile'), className: 'collage-c', depth: 12 },
]

function ParallaxImage({ item, mx, my }) {
  const x = useTransform(mx, (v) => v * item.depth)
  const y = useTransform(my, (v) => v * item.depth)

  return (
    <motion.figure
      className={`collage-item ${item.className}`}
      style={{ x, y, aspectRatio: item.project.ratio }}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <img src={item.project.cover.src} alt="" />
    </motion.figure>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const isDesktop = useIsDesktop()
  const mx = useSpring(useMotionValue(0), { damping: 40, stiffness: 120 })
  const my = useSpring(useMotionValue(0), { damping: 40, stiffness: 120 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const visualOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.4])

  function handleMouseMove(e) {
    if (!isDesktop) return
    const rect = sectionRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(px)
    my.set(py)
  }

  return (
    <section
      id="top"
      className="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
    >
      <div className="hero-grid">
        <div className="hero-text">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="eyebrow-mark" aria-hidden="true" />
            Portfolio — Kathmandu, Nepal
          </motion.p>

          <h1 className="hero-title">
            <span className="line-mask">
              <motion.span custom={0} variants={lineVariants} initial="hidden" animate="visible">
                SAHIL
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span custom={1} variants={lineVariants} initial="hidden" animate="visible">
                SHRESTHA
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            Graphic Designer<span>&amp; AI Visual Creator</span>
          </motion.p>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            I create bold visual identities, advertising creatives and
            AI-powered visuals that help businesses stand out.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#work"
              className="btn btn-primary"
              data-cursor="button"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#work')
              }}
            >
              View Selected Work
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#contact"
              className="btn btn-ghost"
              data-cursor="button"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact')
              }}
            >
              Start a Project
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          style={{ y: visualY, opacity: visualOpacity }}
        >
          {collage.map((item) => (
            <ParallaxImage key={item.project.slug} item={item} mx={mx} my={my} />
          ))}
        </motion.div>
      </div>

      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <span>Scroll</span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  )
}
