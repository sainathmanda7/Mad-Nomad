// hooks/useDeviceTier.ts — Device capability detection (Rule 7)
'use client'

import { useState, useEffect } from 'react'

/**
 * useDeviceTier — Detects device capability for 3D rendering.
 * 
 * CRITICAL: Default to skip3D: true on initial render (SSR + first paint).
 * This prevents:
 * 1. R3F Canvas from mounting during SSR (hydration mismatch)
 * 2. Flash of 3D content before capability detection completes
 * 
 * On client mount, the effect evaluates actual hardware capability
 * and upgrades to skip3D: false for capable devices.
 */
export function useDeviceTier() {
  const [tier, setTier] = useState({ skip3D: true, reducedMotion: false })

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowEnd = navigator.hardwareConcurrency <= 4 || /Mobi/.test(navigator.userAgent)
    setTier({ skip3D: reducedMotion || lowEnd, reducedMotion })
  }, [])

  return tier
}
