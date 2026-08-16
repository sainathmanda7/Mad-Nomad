'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { Eyebrow, Reveal } from './primitives'
import { useDeviceTier } from '@/hooks/useDeviceTier'

// Code-split the 3D terrain Canvas via next/dynamic with ssr: false (Blueprint Section 5)
// R3F must NEVER execute on the server
const LocationScene = dynamic(() => import('./location/LocationScene'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[60vh] items-center justify-center bg-canopy/30">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage/50">
        Loading terrain…
      </span>
    </div>
  ),
})

const chips = [
  'Tea estate location',
  '10-min drive to Laws Falls',
  '4.9 km from town center',
  'Toy train nearby',
  'Yoga & games room',
  'Bonfire-friendly garden',
]

/**
 * Location — Interactive terrain on capable devices, static chips on low-end.
 * Blueprint Section 4.5: second Canvas, lazy-loaded with non-WebGL fallback.
 */
export function Location() {
  const { skip3D } = useDeviceTier()

  return (
    <section
      id="location"
      className="topo-bg relative bg-ink px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="location-heading"
    >
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow className="text-brass">Where you&apos;ll be</Eyebrow>
          <h2
            id="location-heading"
            className="mt-5 max-w-2xl font-serif text-3xl font-semibold leading-tight text-mist text-balance sm:text-4xl lg:text-5xl"
          >
            Tucked into the folds of the Nilgiris, where the road runs out and
            the quiet begins
          </h2>
          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-sage">
            Close enough to Coonoor for a chai run, far enough that the loudest
            thing at night is the rustling tea leaves. Bring boots, leave the itinerary.
          </p>
        </Reveal>

        {/* 3D terrain on capable devices */}
        {!skip3D && (
          <Reveal delay={0.15}>
            <div className="mt-12 overflow-hidden rounded-xl border border-sage/15">
              <LocationScene />
            </div>
          </Reveal>
        )}

        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-wrap gap-3">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-sage/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-parchment/85 transition-colors duration-200 hover:border-brass/50 hover:text-brass"
              >
                {chip}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
