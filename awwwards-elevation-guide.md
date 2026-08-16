# Awwwards Elevation Guide: Mad & Nomad

This guide provides the necessary implementations to elevate the Mad & Nomad project into an Awwwards-winning site, focusing on experiential polish, extreme performance, and deep accessibility.

## Phase 1: Experiential Polish & Choreography

### 1. Custom WebGL Preloader
A preloader that tracks R3F assets via `useProgress` and transitions out gracefully using Framer Motion to avoid FOUC or blank canvases.

```tsx
// components/mad-nomad/preloader.tsx
'use client'

import { useProgress } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Preloader() {
  const { progress, active } = useProgress()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (progress === 100 && !active) {
      // Add a slight delay so it doesn't snap instantly
      const timeout = setTimeout(() => setIsLoaded(true), 800)
      return () => clearTimeout(timeout)
    }
  }, [progress, active])

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-mist)] text-[var(--color-canopy)]"
        >
          <div className="font-serif text-3xl font-medium tracking-wide">
            MAD & NOMAD
          </div>
          <div className="mt-8 h-[1px] w-48 overflow-hidden bg-black/10">
            <motion.div
              className="h-full bg-[var(--color-canopy)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] opacity-60">
            Loading {Math.round(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
```

### 2. Immersive Audio Design
A lightweight audio manager to toggle ambient sounds and interaction effects. Make sure you respect accessibility by keeping it muted by default.

```tsx
// hooks/useAudioManager.ts
'use client'

import { useEffect, useState, useRef } from 'react'

export function useAudioManager() {
  const [isMuted, setIsMuted] = useState(true) // Default muted for a11y
  const ambientAudio = useRef<HTMLAudioElement | null>(null)
  const creakAudio = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Only initialize audio on the client
    ambientAudio.current = new Audio('/sounds/nilgiris-wind.mp3')
    ambientAudio.current.loop = true
    ambientAudio.current.volume = 0.3

    creakAudio.current = new Audio('/sounds/wood-creak.mp3')
    creakAudio.current.volume = 0.5
  }, [])

  useEffect(() => {
    if (ambientAudio.current) {
      if (!isMuted) {
        ambientAudio.current.play().catch(() => setIsMuted(true))
      } else {
        ambientAudio.current.pause()
      }
    }
  }, [isMuted])

  const playCreak = () => {
    if (!isMuted && creakAudio.current) {
      creakAudio.current.currentTime = 0
      creakAudio.current.play().catch(() => {})
    }
  }

  const toggleMute = () => setIsMuted(!isMuted)

  return { isMuted, toggleMute, playCreak }
}
```

### 3. Custom Cursor
A reactive Framer Motion cursor that morphs intelligently based on context. Add `data-cursor="lightbox"` or `data-cursor="drag"` to your interactive elements.

```tsx
// components/ui/custom-cursor.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState('default')

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY })

    const manageHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a') || target.closest('button')) {
        setCursorVariant('hover')
      } else if (target.closest('[data-cursor="drag"]')) {
        setCursorVariant('drag')
      } else if (target.closest('[data-cursor="lightbox"]')) {
        setCursorVariant('lightbox')
      } else {
        setCursorVariant('default')
      }
    }

    window.addEventListener('mousemove', mouseMove)
    window.addEventListener('mouseover', manageHover)

    return () => {
      window.removeEventListener('mousemove', mouseMove)
      window.removeEventListener('mouseover', manageHover)
    }
  }, [])

  const variants = {
    default: { x: mousePosition.x - 8, y: mousePosition.y - 8, height: 16, width: 16 },
    hover: { x: mousePosition.x - 24, y: mousePosition.y - 24, height: 48, width: 48, mixBlendMode: 'difference' as const },
    drag: { x: mousePosition.x - 32, y: mousePosition.y - 32, height: 64, width: 64, backgroundColor: 'rgba(192, 138, 78, 0.8)' }, // color-brass with opacity
    lightbox: { x: mousePosition.x - 24, y: mousePosition.y - 24, height: 48, width: 48, backgroundColor: 'var(--color-mist)' }
  }

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden rounded-full bg-[var(--color-bark)] md:block mix-blend-difference"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    />
  )
}
```

## Phase 2: Extreme Performance & Asset Optimization

### 1. 3D Model Optimization
Use `gltf-pipeline` for Draco compression to heavily minimize payload size. Run these CLI commands on your raw GLB files:

```bash
# Install globally
npm install -g gltf-pipeline

# Compress the signboard
gltf-pipeline -i public/models/signboard-raw.glb -o public/models/signboard.glb -d --draco.compressionLevel 10

# Compress the terrain
gltf-pipeline -i public/models/terrain-raw.glb -o public/models/terrain.glb -d --draco.compressionLevel 10
```
Then use `gltfjsx` to generate declarative, pre-optimized React components:
```bash
npx gltfjsx@latest public/models/signboard.glb -t --transform
```

### 2. Next.js Optimization
Aggressively optimize images and lazy-load heavy components dynamically (e.g., deferring the `LocationScene`).

**`next.config.mjs`:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'], // AVIF provides superior compression
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  experimental: {
    optimizeCss: true, // Requires installing critters: npm i critters
  }
};

export default nextConfig;
```

**Dynamic Import in `page.tsx`:**
```tsx
import dynamic from 'next/dynamic'

// Aggressively lazy load the 3D scenes. They only load when requested or when nearing the viewport.
const LocationScene = dynamic(() => import('@/components/mad-nomad/location/LocationScene').then(m => m.LocationScene), {
  ssr: false, // Never load R3F on the server
  loading: () => <div className="h-[50vh] w-full animate-pulse bg-black/5" /> // Fallback skeleton
})

const HeroScene = dynamic(() => import('@/components/mad-nomad/hero/SignboardScene').then(m => m.SignboardScene), {
  ssr: false,
})
```

## Phase 3: Accessibility (a11y), SEO, & Integration

### 1. Canvas Accessibility
Ensure screen readers can interpret the WebGL content by utilizing ARIA and hidden text layers since R3F canvases are opaque to SRs.

```tsx
// components/mad-nomad/hero/SignboardScene.tsx
import { Canvas } from '@react-three/fiber'

export function SignboardScene() {
  return (
    <div className="relative h-full w-full">
      {/* Screen reader fallback text placed behind the canvas */}
      <div 
        className="sr-only" 
        role="img" 
        aria-label="A 3D representation of a carved wooden heritage signboard swinging gently on chains against a misty tea estate canopy."
      >
        <p>The signboard reads 'Mad & Nomad' and signifies the entrance to the 100-year-old Nilgiris bungalow.</p>
      </div>
      
      <Canvas
        aria-hidden="true" // Hide raw canvas from SR, rely on the sr-only div
        dpr={[1, 2]}
      >
        {/* R3F contents go here */}
      </Canvas>
    </div>
  )
}
```

### 2. Heritage Schema Markup
Place this Schema in your `layout.tsx` to help Google index the property correctly.

```tsx
// components/mad-nomad/seo-schema.tsx
import Script from 'next/script'

export function HeritageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Mad & Nomad",
    "description": "A 100-year-old colonial-era bungalow, working tea estate, and premium heritage hostel in the Nilgiris.",
    "url": "https://madandnomad.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Coonoor",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Working Tea Estate", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Private Waterfalls", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Stargazing Zones", "value": true }
    ]
  }

  return (
    <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  )
}
```

### 3. CTA WhatsApp Integration
A robust utility function to generate context-aware WhatsApp links that track the user's intent.

```ts
// lib/whatsapp-utils.ts
export type ContextSource = 'hero' | 'gallery' | 'location' | 'story'

interface WhatsAppParams {
  phoneNumber: string;
  source: ContextSource;
  galleryRoom?: string;
}

export function generateWhatsAppLink({ phoneNumber, source, galleryRoom }: WhatsAppParams): string {
  const baseUri = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}`;
  let message = "Hi Mad & Nomad team! I'm interested in booking a stay at the heritage bungalow.";

  if (source === 'gallery' && galleryRoom) {
    message = `Hi Mad & Nomad team! I was looking at the ${galleryRoom} in your gallery and I'd love to check availability.`;
  } else if (source === 'location') {
    message = "Hi Mad & Nomad team! I'm looking at your estate map and I'm interested in visiting. How do I book?";
  }

  return `${baseUri}?text=${encodeURIComponent(message)}`;
}
```

**Usage inside `cta-footer.tsx`:**
```tsx
import { generateWhatsAppLink } from '@/lib/whatsapp-utils'

// ...inside component
const whatsappUrl = generateWhatsAppLink({
  phoneNumber: '+919876543210',
  source: 'gallery',
  galleryRoom: 'Estate View Suite' // Dynamically set this via state if the user spent most time here
})

return (
  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="custom-button-styles">
    Book via WhatsApp
  </a>
)
```