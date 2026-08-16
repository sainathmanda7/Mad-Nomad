'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState('default')

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY })

    const manageHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a') || target.closest('button')) {
        setCursorVariant('hover')
      } else if (target.closest('[data-cursor="drag"]')) {
        setCursorVariant('drag')
      } else if (target.closest('[data-cursor="lightbox"]')) {
        setCursorVariant('lightbox')
      } else {
        setCursorVariant('default')
      }
    }

    window.addEventListener('mousemove', mouseMove)
    window.addEventListener('mouseover', manageHover)

    return () => {
      window.removeEventListener('mousemove', mouseMove)
      window.removeEventListener('mouseover', manageHover)
    }
  }, [])

  const variants = {
    default: { x: mousePosition.x - 8, y: mousePosition.y - 8, height: 16, width: 16 },
    hover: { x: mousePosition.x - 24, y: mousePosition.y - 24, height: 48, width: 48, mixBlendMode: 'difference' as const },
    drag: { x: mousePosition.x - 32, y: mousePosition.y - 32, height: 64, width: 64, backgroundColor: 'rgba(192, 138, 78, 0.8)' },
    lightbox: { x: mousePosition.x - 24, y: mousePosition.y - 24, height: 48, width: 48, backgroundColor: 'var(--color-mist)' }
  }

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden rounded-full bg-bark md:block mix-blend-difference"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    />
  )
}
