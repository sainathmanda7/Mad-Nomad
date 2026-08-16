'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { Eyebrow, Reveal } from './primitives'

/**
 * BungalowStory — Pinned horizontal scroll narrative (Blueprint Section 4.3).
 * GSAP-pinned on desktop (matchMedia-gated per Rule 7), vertical stack on mobile.
 * One timeline, one ScrollTrigger, sequenced children — no separate triggers per panel.
 * Images use next/image with onLoad reveal via Framer Motion.
 */
const panels = [
  {
    eyebrow: 'The Estate',
    title: 'A century of wild beauty',
    body: 'Built in the 1920s by a tea planter who preferred sunsets over spreadsheets. The bungalow sits on 4 acres of working tea estate, surrounded by shola forests and eucalyptus groves that have been here longer than the roads.',
    image: '/images/Tea-Plantation-workers.jpg',
    alt: 'Tea plantation workers picking leaves in the misty Nilgiris hills',
  },
  {
    eyebrow: 'The Waterfalls',
    title: 'Your own private cascade',
    body: 'A 10-minute trail through the estate leads to a waterfall that doesn\'t appear on tourist maps. No crowds, no selfie sticks — just cold mountain water and the sound of it hitting ancient rocks.',
    image: '/images/Sun-rise.jpg',
    alt: 'Golden sunrise over the Nilgiris valley with mist rolling through the hills',
  },
  {
    eyebrow: 'The Stars',
    title: 'Zero light pollution, infinite sky',
    body: 'At 6,000 feet with no city glow for miles, the Milky Way isn\'t a metaphor here. The stargazing deck has blankets, a telescope, and absolutely no cell service — by design.',
    image: '/images/Tea-in-Tea-Plantations.jpg',
    alt: 'A cup of tea held against the backdrop of vast tea plantations',
  },
  {
    eyebrow: 'The Rooms',
    title: 'Bunks with character, not thread counts',
    body: 'Twelve bunks in rooms that still have their original teak window frames. The floorboards creak, the brass handles tarnish, and the views from every window are worth more than any minibar.',
    image: '/images/WildLife.jpg',
    alt: 'Wildlife and lush greenery surrounding the heritage property',
  },
]

/** Framer Motion wrapper that reveals an image with a scale-down effect once loaded. */
function ImageReveal({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      className="relative h-full w-full overflow-hidden"
      initial={{ opacity: 0, scale: 1.08 }}
      animate={loaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        quality={80}
        onLoad={() => setLoaded(true)}
      />
    </motion.div>
  )
}

export function BungalowStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    let cleanup: (() => void) | undefined

    import('@/lib/gsapConfig').then(({ default: gsap, ScrollTrigger }) => {
      if (!sectionRef.current || !trackRef.current) return

      const mm = gsap.matchMedia()

      // Desktop: pinned horizontal scroll
      mm.add('(min-width: 768px)', () => {
        const panelCount = panels.length
        const track = trackRef.current!

        gsap.to(track, {
          xPercent: -100 * (panelCount - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            end: `+=${panelCount * 100}%`,
          },
        })

        // Subtle parallax on each panel's image — GSAP only, hardware-accelerated transform
        const imageContainers = track.querySelectorAll('.story-img-parallax')
        imageContainers.forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                scrub: 1,
                start: 'top top',
                end: `+=${panelCount * 100}%`,
              },
            }
          )
        })
      })

      // Mobile: simple fade-up-on-enter per panel, no pin
      mm.add('(max-width: 767px)', () => {
        const panelEls = sectionRef.current!.querySelectorAll('.story-panel')
        panelEls.forEach((panel) => {
          gsap.from(panel, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          })
        })
      })

      cleanup = () => {
        mm.revert()
      }
    })

    return () => {
      cleanup?.()
    }
  }, [prefersReduced])

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative overflow-hidden bg-mist"
      aria-labelledby="story-heading"
    >
      {/* Horizontal track (desktop) / vertical stack (mobile) */}
      <div
        ref={trackRef}
        className="flex flex-col md:flex-row md:flex-nowrap"
        style={{ willChange: 'transform' }}
      >
        {panels.map((panel, i) => (
          <div
            key={panel.eyebrow}
            className="story-panel flex w-full flex-shrink-0 flex-col md:flex-row md:w-screen md:min-h-screen"
          >
            {/* Image half */}
            <div className="relative w-full md:w-1/2 min-h-[50vh] md:min-h-screen overflow-hidden">
              <div className="story-img-parallax h-full w-full" style={{ willChange: 'transform' }}>
                <ImageReveal src={panel.image} alt={panel.alt} />
              </div>
            </div>

            {/* Text half */}
            <div className="flex w-full flex-col justify-center px-8 py-12 md:w-1/2 md:px-16 md:py-0">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-roof">
                {panel.eyebrow}
              </span>
              <h2
                id={i === 0 ? 'story-heading' : undefined}
                className="mt-4 font-serif text-3xl font-semibold leading-tight text-canopy text-balance sm:text-4xl lg:text-5xl"
              >
                {panel.title}
              </h2>
              <div className="cross-stitch-divider my-6 border-t-2 border-dashed border-roof/40" aria-hidden="true" />
              <p className="max-w-md font-sans text-base leading-relaxed text-canopy/85">
                {panel.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
