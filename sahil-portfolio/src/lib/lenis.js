import Lenis from 'lenis'

let instance = null

export function createLenis() {
  if (instance) return instance
  instance = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    smoothWheel: true,
  })
  return instance
}

export function destroyLenis() {
  instance?.destroy()
  instance = null
}

export function getLenis() {
  return instance
}

export function scrollToSection(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { offset: -80, duration: 1.3 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
