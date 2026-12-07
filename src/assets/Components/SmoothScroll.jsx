import { useEffect } from 'react'
import Lenis from 'lenis'

let lenisInstance = null

export const getLenis = () => lenisInstance

export const scrollToTopSmooth = () => {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.2 })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

export const scrollToElementSmooth = (target) => {
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.2, offset: -90 })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}

const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (time) => 1 - Math.pow(1 - time, 4),
      smoothWheel: true,
      syncTouch: false,
    })

    lenisInstance = lenis

    let animationFrame = 0
    const raf = (time) => {
      lenis.raf(time)
      animationFrame = requestAnimationFrame(raf)
    }

    animationFrame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(animationFrame)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  return null
}

export default SmoothScroll
