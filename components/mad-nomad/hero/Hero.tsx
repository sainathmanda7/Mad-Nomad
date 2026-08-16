'use client'

import React, { useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { useDeviceTier } from '@/hooks/useDeviceTier'
import { HeroFallback } from './HeroFallback'
import { HangingSign } from '../hanging-sign'

// Code-split the Canvas via next/dynamic with ssr: false (Blueprint Section 5)
// R3F must NEVER execute on the server — using next/dynamic instead of React.lazy
// ensures no SSR hydration mismatch and proper code-splitting
const SignboardScene = dynamic(() => import('./SignboardScene'), {
  ssr: false,
  loading: () => null, // HeroFallback is the visual fallback, not a loading spinner
})

/**
 * Hero.tsx — Orchestrates GSAP timeline + Canvas (Blueprint Section 4.2).
 * Branches on useDeviceTier: skip3D → HeroFallback, otherwise → 3D Canvas.
 * GSAP ScrollTrigger pins the hero for the first scroll phase.
 */
export function Hero() {
  const { skip3D } = useDeviceTier()
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const ease = [0.22, 1, 0.36, 1] as const

  // GSAP ScrollTrigger pin — only on capable devices
  useEffect(() => {
    if (skip3D || prefersReduced) return

    let cleanup: (() => void) | undefined

    import('@/lib/gsapConfig').then(({ default: gsap, ScrollTrigger }) => {
      if (!sectionRef.current) return

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=60%',
        pin: true,
        pinSpacing: true,
      })

      cleanup = () => {
        trigger.kill()
      }
    })

    return () => {
      cleanup?.()
    }
  }, [skip3D, prefersReduced])

  // Low-end / reduced-motion → fully static hero, no Canvas mount at all
  if (skip3D) {
    return <HeroFallback />
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden min-h-[100vh]"
    >
      {/* Full-bleed background — next/image for optimized format serving */}
      <Image
        src="/images/Frontier-Aerial-view.jpg"
        alt="Aerial view of the heritage bungalow in the Nilgiris tea estates"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0"
        quality={85}
      />
      {/* Very thin glassmorphism — background stays clearly visible */}
      <div className="absolute inset-0 z-[1] bg-canopy/15 backdrop-blur-[2px]" />

      {/* 3D Canvas — lazy loaded with next/dynamic ssr:false */}
      <SignboardScene />

      {/* Ambient overlays */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] [background-image:radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(183,196,160,0.1),transparent_60%)]"
        style={
          prefersReduced
            ? undefined
            : { animation: 'mist-drift 18s ease-in-out infinite' }
        }
      />

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] h-32 bg-gradient-to-t from-canopy/40 to-transparent" />

      {/* 2D SVG Hanging Sign — overlaid on top of 3D canvas */}
      <div className="relative z-[4]">
        <HangingSign />
      </div>

      {/* Text content below sign */}
      <div className="relative z-[4] mx-auto max-w-4xl px-4 pt-[420px] sm:pt-[500px] md:pt-[520px] pb-20 text-center sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.7, ease }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-brass">
            Nilgiris, Tamil Nadu · 6,000 ft
          </span>
        </motion.div>

        <motion.h1
          id="hero-heading"
          className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-mist text-balance sm:text-5xl lg:text-6xl"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.08, ease }
          }
        >
          A heritage bungalow nestled in lush{' '}
          <em className="font-serif italic text-brass" style={{ fontStyle: 'italic' }}>
            tea plantations
          </em>{' '}
          with no small talk
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-lg font-sans text-base leading-relaxed text-sage sm:text-lg"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.16, ease }
          }
        >
          Creaky teak floors, roaming buffaloes, and a veranda made for slow
          mornings. An adults-only (18–55) hostel for people who&apos;d rather
          wander than be waited on.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.24, ease }
          }
        >
          <a
            href="https://wa.me/910000000000"
            className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:scale-[1.03] hover:brightness-110 hover:bg-light-brass"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            Book a bunk
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-full border border-sage/35 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-parchment transition-colors duration-200 hover:border-light-brass hover:text-light-brass"
          >
            See the place
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
