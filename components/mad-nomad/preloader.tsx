'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'

/**
 * Preloader — DOM/font-ready overlay (no R3F dependency).
 * Shows a branded "MAD & NOMAD" loader with a progress bar.
 * 
 * Strategy: Instead of depending on @react-three/drei's useProgress
 * (which requires R3F assets to be loading), we use a combination of:
 * 1. document.fonts.ready — waits for custom fonts to load
 * 2. A quick simulated progress for perceived responsiveness
 * 3. A 2500ms hard failsafe
 * 
 * This ensures the preloader never blocks the page for too long.
 */
export function Preloader() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef(0)

  useEffect(() => {
    let animFrame: number
    let done = false

    const finish = () => {
      if (done) return
      done = true
      setProgress(100)
      // Brief pause so the user sees 100% before exit animation
      setTimeout(() => setIsLoaded(true), 400)
    }

    // Simulate smooth progress ramp (0→85 quickly, then slows down)
    const tick = () => {
      if (done) return
      progressRef.current += (90 - progressRef.current) * 0.08
      setProgress(Math.round(progressRef.current))
      animFrame = requestAnimationFrame(tick)
    }
    animFrame = requestAnimationFrame(tick)

    // Wait for fonts, then complete
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        // Small delay so it doesn't snap instantly on cache hit
        setTimeout(finish, 300)
      })
    }

    // Hard failsafe — never block longer than 2.5s
    const failsafe = setTimeout(finish, 2500)

    return () => {
      done = true
      cancelAnimationFrame(animFrame)
      clearTimeout(failsafe)
    }
  }, [])

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-mist text-canopy"
        >
          <div className="font-serif text-3xl font-medium tracking-wide">
            MAD & NOMAD
          </div>
          <div className="mt-8 h-[1px] w-48 overflow-hidden bg-black/10">
            <motion.div
              className="h-full bg-canopy"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.15 }}
            />
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] opacity-60">
            Loading {Math.round(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
