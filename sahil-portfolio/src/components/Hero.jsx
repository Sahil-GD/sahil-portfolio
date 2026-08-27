import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { projects } from '../data/projects'
import { scrollToSection } from '../lib/lenis'
import { useIsDesktop, usePrefersReducedMotion } from '../lib/useMediaQuery'

const lineVariants = {
  hidden: { y: '115%', opacity: 0, filter: 'blur(14px)' },
  visible: (i) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.95, delay: 0.55 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

// All 4 real projects, one per industry (brand identity, food,
// fashion product, e-commerce). Each slot's aspect-ratio matches its
// image's true proportions exactly, so the collage layers real work
// with zero forced cropping.
const find = (slug) => projects.find((p) => p.slug === slug)

// depth keeps mouse-parallax movement within ~6-8px (spec: max X ~8px,
// max Y ~6px). rotate is each photo's own quiet, permanent tilt, like
// prints laid on a desk — the static composition has to look right
// before any interaction happens. Staggered delay + a springy overshoot
// is where the "personality" lives, instead of a literal character.
const collage = [
  { project: find('vato-shop'), className: 'collage-a', depth: 14, rotate: -1.4, delay: 0.95 },
  { project: find('namaste-cafe'), className: 'collage-b', depth: 16, rotate: 1.1, delay: 1.1 },
  { project: find('nordvale-magnesium'), className: 'collage-c', depth: 10, rotate: -0.9, delay: 1.25 },
  { project: find('streetwear-drop'), className: 'collage-d', depth: 12, rotate: 1.6, delay: 1.4 },
]

function ParallaxImage({ item, mx, my }) {
  const x = useTransform(mx, (v) => v * item.depth)
  const y = useTransform(my, (v) => v * item.depth)
  // Mouse-linked tilt, kept inside +/-2deg per the brief — this is meant
  // to read as "photographs shifting slightly," never as an obvious 3D effect.
  const rotateX = useTransform(my, (v) => v * -3)
  const rotateY = useTransform(mx, (v) => v * 3)

  return (
    <motion.figure
      className={`collage-item ${item.className}`}
      style={{ x, y, rotateX, rotateY, rotateZ: item.rotate, aspectRatio: item.project.ratio }}
      initial={{ opacity: 0, y: 52, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{
        scale: 1.05,
        z: 28,
        transition: { type: 'spring', stiffness: 320, damping: 16, mass: 0.6 },
      }}
      transition={{
        type: 'spring',
        stiffness: 170,
        damping: 15,
        mass: 0.9,
        delay: item.delay,
      }}
    >
      <img src={item.project.cover.src} alt="" loading="eager" fetchPriority="high" />
    </motion.figure>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const isDesktop = useIsDesktop()
  const prefersReducedMotion = usePrefersReducedMotion()
  // Livelier than a heavily-damped follow — a touch of natural
  // overshoot when the mouse stops, instead of a flat, mechanical glide.
  const mx = useSpring(useMotionValue(0), { damping: 18, stiffness: 160, mass: 0.5 })
  const my = useSpring(useMotionValue(0), { damping: 18, stiffness: 160, mass: 0.5 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const visualOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.4])

  function handleMouseMove(e) {
    if (!isDesktop || prefersReducedMotion) return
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
            I design brand identities and advertising campaigns, then push
            them further with AI-assisted visuals — built for businesses
            that want to stand out, not blend in.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#work"
              className="text-cta"
              data-cursor="button"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#work')
              }}
            >
              View Work <span>&rarr;</span>
            </a>
            <a
              href="#contact"
              className="text-cta"
              data-cursor="button"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact')
              }}
            >
              Contact Me <span>&rarr;</span>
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
