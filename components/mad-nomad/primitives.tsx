'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Scroll-triggered reveal wrapper.
 * Respects prefers-reduced-motion by collapsing to instant visibility.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  )
}

/**
 * Mono-spaced eyebrow label.
 * IBM Plex Mono, uppercase, wide letter-tracking.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`font-mono text-xs uppercase tracking-[0.28em] ${className ?? ''}`}
    >
      {children}
    </span>
  )
}

/**
 * Art-directed gradient placeholder for photography.
 * Each gradient is tuned to suggest its real subject using only token-palette colors.
 * Includes a radial light-leak overlay for depth and a monospace caption tag.
 */
export function Placeholder({
  tag,
  alt,
  className,
  from = 'from-moss',
  via = 'via-rust',
  to = 'to-deep-moss',
}: {
  tag: string
  alt?: string
  className?: string
  from?: string
  via?: string
  to?: string
}) {
  return (
    <div
      role="img"
      aria-label={alt ?? tag.replace('📷 ', '')}
      className={`relative overflow-hidden bg-gradient-to-br ${from} ${via} ${to} ${className ?? ''}`}
    >
      {/* Dual radial light-leak for tonal depth */}
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_30%_20%,rgba(215,173,110,0.5),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(183,196,160,0.35),transparent_50%)]" />
      {/* Soft directional haze overlay */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(160deg,rgba(234,227,206,0.3)_0%,transparent_40%,transparent_60%,rgba(19,40,33,0.2)_100%)]" />
      {/* Caption tag */}
      <div className="absolute bottom-3 left-3 rounded-full bg-ink/45 px-3 py-1 font-mono text-[11px] tracking-wide text-parchment/90 backdrop-blur-sm">
        {tag}
      </div>
    </div>
  )
}
