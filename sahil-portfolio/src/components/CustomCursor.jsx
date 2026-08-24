import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useIsDesktop } from '../lib/useMediaQuery'

export default function CustomCursor() {
  const isDesktop = useIsDesktop()
  const [label, setLabel] = useState(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { damping: 32, stiffness: 420, mass: 0.4 })
  const springY = useSpring(y, { damping: 32, stiffness: 420, mass: 0.4 })

  useEffect(() => {
    if (!isDesktop) return

    function onMove(e) {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target.closest('[data-cursor]')
      setLabel(target ? target.getAttribute('data-cursor') : null)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [isDesktop, x, y])

  if (!isDesktop) return null

  return (
    <motion.div
      className={`custom-cursor${label ? ` is-${label}` : ''}`}
      style={{ translateX: springX, translateY: springY }}
      aria-hidden="true"
    >
      <span className="custom-cursor-dot">
        {label === 'view' && (
          <span className="custom-cursor-label">
            VIEW
            <br />
            PROJECT
          </span>
        )}
      </span>
    </motion.div>
  )
}
