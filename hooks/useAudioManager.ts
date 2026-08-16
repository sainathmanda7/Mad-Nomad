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
