'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

export function LuggageTag() {
  const [visible, setVisible] = useState(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/910000000000"
          aria-label="Book on WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-brass py-3 pl-8 pr-5 text-ink shadow-xl shadow-ink/40 transition-all duration-300 hover:scale-[1.06] hover:brightness-110 hover:bg-light-brass"
          style={{
            clipPath:
              'polygon(18px 0, 100% 0, 100% 100%, 18px 100%, 0 50%)',
            /* Gentle idle sway — restrained, like a tag hanging from a strap */
            animation: prefersReduced ? 'none' : 'tag-sway 4s ease-in-out infinite',
          }}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Punch hole */}
          <span
            className="absolute left-[9px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ink/80"
            aria-hidden="true"
          />
          {/* Tiny ring around punch hole — like a reinforced eyelet */}
          <span
            className="absolute left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-ink/20"
            aria-hidden="true"
          />
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
            Book on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
