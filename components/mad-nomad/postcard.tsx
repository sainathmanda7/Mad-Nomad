'use client'

import Image from 'next/image'
import { Reveal } from './primitives'

export function Postcard() {
  return (
    <section className="relative bg-mist px-4 py-20 sm:px-6 sm:py-28 overflow-hidden" aria-label="Guest testimonial">
      {/* Atmospheric background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Grab-something-in-heaven.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-10"
          quality={60}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <Reveal>
          <figure
            className="postmark-corner rounded-sm border-2 border-dashed border-roof/35 bg-paper px-8 py-12 text-center shadow-2xl shadow-ink/15 sm:px-14 sm:py-16"
            style={{ transform: 'rotate(-1.2deg)' }}
          >
            <blockquote className="font-serif text-2xl italic leading-snug text-canopy text-balance sm:text-3xl">
              &ldquo;I came for two nights and rebooked from the veranda. The
              waterfall, the strangers, the silence — it ruins ordinary hotels
              for you.&rdquo;
            </blockquote>
            <figcaption className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-roof">
              — Meera K. · Solo traveler, Bengaluru
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
