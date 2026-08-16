'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Eyebrow, Placeholder } from './primitives'
import { HangingSign } from './hanging-sign'

export function Hero() {
  const prefersReduced = useReducedMotion()

  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-4 pb-24 pt-32 sm:px-6 sm:pt-40 lg:pb-28 min-h-[70vh] sm:min-h-[85vh]"
    >
      {/* Background Image & Glassmorphism Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/Background.png')" }}
      />
      <div className="absolute inset-0 z-0 bg-deep-moss/10 backdrop-blur-[2px]" />
      {/* Radial sage glow — slow ambient drift to suggest mist movement */}
      <div
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(183,196,160,0.18),transparent_60%)]"
        style={
          prefersReduced
            ? undefined
            : { animation: 'mist-drift 18s ease-in-out infinite' }
        }
      />
      {/* Secondary warm glow — bottom right, low-key */}
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(ellipse_40%_35%_at_75%_80%,rgba(184,134,62,0.07),transparent_50%)]" />

      {/* Thin mist-band SVG — horizontal wisps across the lower third */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-[0.04]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 120 Q360 80 720 130 T1440 100 V200 H0Z"
          fill="#b7c4a0"
        />
        <path
          d="M0 150 Q480 110 960 155 T1440 130 V200 H0Z"
          fill="#eae3ce"
        />
      </svg>

      <HangingSign />


    </section>
  )
}
