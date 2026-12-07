import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const MaskReveal = ({
  children,
  className = '',
  delay = 0,
  direction = 'right',
}) => {
  const prefersReducedMotion = useReducedMotion()
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const element = elementRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.15 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  return (
    <div
      ref={elementRef}
      className={`mask-reveal ${isVisible ? `mask-reveal-active mask-reveal-${direction}` : ''} ${className}`}
      style={isVisible ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}

export default MaskReveal
