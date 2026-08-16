'use client'

import { useState, useCallback } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Eyebrow, Reveal } from './primitives'
import { Lightbox } from './gallery/Lightbox'

/**
 * Gallery — Bento grid with Framer Motion layout + AnimatePresence lightbox.
 * Blueprint Section 4.4: CSS grid masonry, no GSAP needed here.
 * Framer Motion owns this whole section: layout prop for reflow, AnimatePresence for lightbox.
 * Images use next/image with onLoad scale reveal and whileHover effects.
 */
const cards = [
  {
    tag: 'Dormitory',
    caption: 'Where stories begin',
    alt: 'The heritage dormitory with original teak bunk beds and warm morning light',
    image: '/images/Dormitory.jpg',
    className: 'sm:col-span-2 sm:row-span-2',
    aspect: 'aspect-[4/5] sm:aspect-auto sm:h-full',
  },
  {
    tag: 'Home View',
    caption: 'The bungalow facade',
    alt: 'Front view of the hundred-year-old heritage bungalow surrounded by gardens',
    image: '/images/Home-view.jpg',
    className: '',
    aspect: 'aspect-[4/3]',
  },
  {
    tag: 'Camps in Heaven',
    caption: 'Under the open sky',
    alt: 'Camping setup amidst the lush tea estate under a clear sky',
    image: '/images/Camps-in-Heaven.jpg',
    className: '',
    aspect: 'aspect-[4/3]',
  },
  {
    tag: 'Place to Create Memories',
    caption: 'Every corner, a memory',
    alt: 'A peaceful corner of the estate ideal for creating memories',
    image: '/images/Place-to-create-memories.jpg',
    className: 'sm:row-span-2',
    aspect: 'aspect-[4/5] sm:aspect-auto sm:h-full',
  },
  {
    tag: 'Peaceful Trance',
    caption: 'Stillness lives here',
    alt: 'A serene view of the misty hills inducing a peaceful trance',
    image: '/images/Peaceful-trance.jpg',
    className: '',
    aspect: 'aspect-[4/3]',
  },
  {
    tag: 'Feels Like Heaven',
    caption: 'The golden hour',
    alt: 'Warm golden-hour light painting the estate in ethereal hues',
    image: '/images/Feels-like-a-heaven.jpg',
    className: '',
    aspect: 'aspect-[4/3]',
  },
]

/** A single gallery card with image load reveal and hover effects. */
function GalleryCard({
  card,
  index,
  onClick,
  prefersReduced,
}: {
  card: (typeof cards)[number]
  index: number
  onClick: () => void
  prefersReduced: boolean | null
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      key={card.tag}
      className={`group cursor-pointer ${card.className}`}
      data-cursor="lightbox"
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              duration: 0.6,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      onClick={onClick}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
    >
      <div
        className={`relative overflow-hidden rounded-lg shadow-lg shadow-ink/30 transition-shadow duration-300 group-hover:shadow-[0_16px_48px_rgba(13,20,32,0.45)] ${card.aspect}`}
      >
        {/* Image with Framer Motion load reveal */}
        <motion.div
          className="relative h-full w-full"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={loaded ? { scale: 1, opacity: 1 } : { scale: 1.05, opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={card.image}
            alt={card.alt}
            fill
            sizes="(min-width: 640px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            quality={80}
            onLoad={() => setLoaded(true)}
          />
        </motion.div>

        {/* Hover overlay — darkens with caption reveal */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-ink/60 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="p-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
              {card.tag}
            </span>
            <p className="mt-0.5 font-sans text-sm text-mist/90">{card.caption}</p>
          </div>
        </div>

        {/* Permanent subtle caption tag */}
        <div className="absolute bottom-3 left-3 z-10 rounded-full bg-ink/45 px-3 py-1 font-mono text-[11px] tracking-wide text-parchment/90 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0">
          📷 {card.tag.toLowerCase()}
        </div>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const prefersReduced = useReducedMotion()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  return (
    <>
      <section id="gallery" className="bg-canopy px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow className="text-brass">A look around</Eyebrow>
            <h2
              id="gallery-heading"
              className="mt-5 max-w-xl font-serif text-3xl font-semibold leading-tight text-mist text-balance sm:text-4xl lg:text-5xl"
            >
              Corners worth waking up for
            </h2>
            <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-sage">
              Every room here has a story it&apos;s still telling. Here&apos;s a
              glimpse — the rest you&apos;ll have to walk into.
            </p>
          </Reveal>

          <div className="mt-12 grid auto-rows-[180px] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[200px]">
            {cards.map((c, i) => (
              <GalleryCard
                key={c.tag}
                card={c}
                index={i}
                onClick={() => setLightboxIndex(i)}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox overlay — Framer Motion AnimatePresence */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            src={cards[lightboxIndex].image}
            alt={cards[lightboxIndex].alt}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </>
  )
}
