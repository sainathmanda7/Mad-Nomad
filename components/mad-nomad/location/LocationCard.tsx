'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

/**
 * LocationCard — Framer Motion AnimatePresence info card (Blueprint Section 4.5).
 * Camera movement is GSAP's job (3D property), card UI is Framer Motion's job (Rule 1).
 */
export function LocationCard({
  title,
  description,
  onClose,
}: {
  title: string
  description: string
  onClose: () => void
}) {
  return (
    <motion.div
      className="absolute bottom-8 left-8 z-20 max-w-sm rounded-xl border border-sage/20 bg-canopy/90 p-6 shadow-2xl shadow-ink/40 backdrop-blur-lg"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={onClose}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-bark/60 text-mist transition-all hover:bg-roof hover:scale-110"
        aria-label="Close"
      >
        <X className="h-4 w-4" strokeWidth={2} />
      </button>
      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">
        Point of interest
      </span>
      <h3 className="mt-2 font-serif text-xl font-semibold text-mist">
        {title}
      </h3>
      <p className="mt-3 font-sans text-sm leading-relaxed text-sage">
        {description}
      </p>
    </motion.div>
  )
}
