'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import Image from 'next/image'

/**
 * Lightbox — Framer Motion AnimatePresence overlay for gallery images.
 * Blueprint Section 4.4: shared-element-style scale+fade.
 * Now renders the real photograph via next/image instead of a gradient placeholder.
 */
export function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string
  alt: string
  onClose: () => void
}) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Prevent body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <motion.div
        className="relative max-h-[85vh] max-w-[90vw]"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[70vh] w-[80vw] max-w-3xl overflow-hidden rounded-lg">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="80vw"
            className="object-cover"
            quality={90}
          />
          {/* Caption */}
          <div className="absolute bottom-4 left-4 z-10 rounded-full bg-ink/50 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide text-parchment/90 backdrop-blur-sm">
            {alt}
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-bark text-mist shadow-lg transition-all hover:bg-roof hover:scale-110"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </button>
      </motion.div>
    </motion.div>
  )
}
