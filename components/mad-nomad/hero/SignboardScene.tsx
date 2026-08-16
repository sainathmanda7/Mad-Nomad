'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, PerformanceMonitor } from '@react-three/drei'
import { SignboardMesh } from './SignboardMesh'
import { useState } from 'react'

/**
 * SignboardScene — R3F scene, default export = <Canvas> contents only.
 * Wraps the 3D sign in a Canvas with environment lighting and performance monitoring.
 * Uses PerformanceMonitor from drei (Blueprint Section 5) to auto-downgrade on low FPS.
 */
export default function SignboardScene() {
  const [dpr, setDpr] = useState(1.5)

  return (
    <div className="relative h-full w-full">
      <div 
        className="sr-only" 
        role="img" 
        aria-label="A 3D representation of a carved wooden heritage signboard swinging gently on chains against a misty tea estate canopy."
      >
        <p>The signboard reads 'Mad & Nomad' and signifies the entrance to the 100-year-old Nilgiris bungalow.</p>
      </div>
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, -0.5, 4], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: true, alpha: true }}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'auto',
        }}
      >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(1.5)}
      />

      {/* Lighting — warm ambient with subtle directional to mimic misty daylight */}
      <ambientLight intensity={0.6} color="#EFE9DC" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={0.8}
        color="#d7ad6e"
        castShadow
      />
      <directionalLight
        position={[-2, 3, -2]}
        intensity={0.3}
        color="#8FA3A6"
      />

      {/* Environment preset for subtle reflections on the chain metal */}
      <Environment preset="forest" environmentIntensity={0.3} />

      {/* The 3D Signboard */}
      <SignboardMesh />
    </Canvas>
    </div>
  )
}
