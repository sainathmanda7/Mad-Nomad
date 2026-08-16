'use client'

import { motion, useReducedMotion } from 'framer-motion'

/**
 * SIGNATURE ELEMENT — Passport Stamp Stats
 *
 * Each stamp is designed to feel like real rubber-on-paper:
 * - Double concentric ring borders (inner dashed, outer solid-thin)
 * - Paper-grain noise texture inside
 * - Genuinely varied rotation per stamp
 * - "Stamp-in" animation: scale overshoot (1.15 → 1.0) with a slight
 *   rotation settle, simulating the physical weight of a rubber stamp
 *   being pressed onto paper and rocking slightly
 */

const stamps = [
  { value: '6,000', label: 'ft above sea level', rotate: -6, settleRotate: -5.2 },
  { value: '1920s', label: 'colonial-era bungalow', rotate: 4, settleRotate: 3.5 },
  { value: '12', label: 'bunks, zero suits', rotate: -2.5, settleRotate: -3.1 },
  { value: '20 min', label: 'ride from town center', rotate: 5, settleRotate: 4.3 },
]

export function Stamps() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      className="bg-mist px-4 py-16 sm:px-6 sm:py-24"
      aria-label="Key facts about Mad & Nomad"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 sm:gap-14">
        {stamps.map((s, i) => (
          <motion.div
            key={s.label}
            className="stamp-grain relative flex h-36 w-36 flex-col items-center justify-center rounded-full text-center sm:h-44 sm:w-44"
            style={{ rotate: `${s.rotate}deg` }}
            /* Stamp-in: scale overshoot + rotation settle */
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 1.18, rotate: s.rotate + 4 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: s.settleRotate,
            }}
            viewport={{ once: true, margin: '-40px' }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    duration: 0.55,
                    delay: i * 0.09,
                    ease: [0.34, 1.56, 0.64, 1], // slight overshoot spring
                  }
            }
          >
            {/* Outer ring — thin solid, slightly uneven via SVG dash */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '2.5px solid rgba(122, 70, 50, 0.45)',
                borderStyle: 'dashed',
                borderDasharray: '6 3',
              }}
              aria-hidden="true"
            />

            {/* Inner concentric ring — tighter, fainter */}
            <div
              className="absolute inset-[7px] rounded-full sm:inset-[9px]"
              style={{
                border: '1px solid rgba(122, 70, 50, 0.2)',
              }}
              aria-hidden="true"
            />

            {/* Innermost faint ring — like ink bleed */}
            <div
              className="absolute inset-[14px] rounded-full sm:inset-[18px]"
              style={{
                border: '0.5px dashed rgba(122, 70, 50, 0.1)',
              }}
              aria-hidden="true"
            />

            {/* Content */}
            <span className="relative z-10 font-serif text-3xl font-bold text-canopy sm:text-4xl">
              {s.value}
            </span>
            <span className="relative z-10 mt-1.5 max-w-[7rem] font-mono text-[9px] uppercase leading-tight tracking-[0.18em] text-roof sm:text-[10px]">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
