'use client'

import { MessageCircle, Menu, X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const links = [
  { label: 'The Bungalow', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
]

/**
 * Navbar — Translucent canopy-green bar, sticky, blurs on scroll past hero.
 * Blueprint Section 4.1: Framer Motion animate on backgroundColor/backdropFilter
 * triggered by IntersectionObserver on the hero (discrete on/off state = Framer Motion's job).
 * CTA pill: "WhatsApp Us" in brass-on-bark, whileHover/whileTap.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40" role="banner">
      <motion.nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-sage/15 px-4 sm:px-6"
        animate={
          scrolled
            ? { backgroundColor: 'rgba(43, 58, 46, 0.88)', paddingTop: '8px', paddingBottom: '8px' }
            : { backgroundColor: 'rgba(43, 58, 46, 0.65)', paddingTop: '14px', paddingBottom: '14px' }
        }
        transition={prefersReduced ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
        style={{ backdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)' }}
      >
        {/* Wordmark — restored as nav context anchor */}
        <a href="#top" className="flex flex-col leading-none" aria-label="Mad & Nomad — back to top">
          <span className="font-serif text-lg font-semibold tracking-tight text-mist sm:text-xl">
            MAD &amp; NOMAD
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage/80">
            Coonoor · Backpackers Hostel
          </span>
        </a>

        {/* Center links — desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-sm text-parchment/85 transition-colors duration-200 hover:text-brass"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* WhatsApp CTA — brass-on-bark pill per blueprint */}
          <motion.a
            href="https://wa.me/910000000000"
            className="inline-flex items-center gap-2 rounded-full bg-brass px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-light-brass"
            aria-label="WhatsApp us to book"
            whileHover={prefersReduced ? undefined : { scale: 1.04 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            <span className="hidden sm:inline">WhatsApp Us</span>
            <span className="sm:hidden">WhatsApp</span>
          </motion.a>

          {/* Mobile menu toggle */}
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-parchment/80 transition-colors hover:text-brass md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="border-b border-sage/10 bg-canopy/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block font-sans text-sm text-parchment/85 transition-colors duration-200 hover:text-brass"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
