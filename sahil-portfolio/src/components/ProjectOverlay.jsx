import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getLenis } from '../lib/lenis'

export default function ProjectOverlay({ project, onClose }) {
  const [index, setIndex] = useState(0)
  const total = project.images.length
  const hasMultiple = total > 1

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowRight') next()
      if (hasMultiple && e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, hasMultiple, next, prev])

  const current = project.images[index]

  return (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="overlay-panel"
        initial={{ y: '4%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        exit={{ y: '2%', opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="overlay-header">
          <div>
            <span className="overlay-category">{project.category}</span>
            <h2 className="overlay-title">{project.name}</h2>
            {project.description && (
              <p className="overlay-description">{project.description}</p>
            )}
          </div>
          <button
            type="button"
            className="overlay-close"
            onClick={onClose}
            data-cursor="button"
            aria-label="Close project"
          >
            <X size={22} />
          </button>
        </header>

        <div className="overlay-viewer">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={`${project.slug}-${index}`}
              className="overlay-figure"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={current.src} alt={`${project.name} visual ${index + 1}`} />
            </motion.figure>
          </AnimatePresence>

          {hasMultiple && (
            <>
              <button
                type="button"
                className="overlay-nav overlay-nav-prev"
                onClick={prev}
                data-cursor="button"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="overlay-nav overlay-nav-next"
                onClick={next}
                data-cursor="button"
                aria-label="Next image"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="overlay-dots">
            <span className="overlay-count">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="overlay-dots-track">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`overlay-dot${i === index ? ' is-active' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  data-cursor="button"
                />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
