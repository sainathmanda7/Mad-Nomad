'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor, Float } from '@react-three/drei'
import { useRef, useState, useMemo, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { LocationCard } from './LocationCard'

/**
 * Terrain mesh — low-poly plane with vertex displacement for hills.
 * Built from PlaneGeometry with vertex noise (Blueprint Section 5: no GLTF).
 */
function TerrainMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(12, 12, 64, 64)
    const positions = geo.attributes.position
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i)
      const y = positions.getY(i)
      // Procedural hills using sine waves
      const height =
        Math.sin(x * 0.5) * Math.cos(y * 0.3) * 0.8 +
        Math.sin(x * 1.2 + 1) * Math.cos(y * 0.8 + 2) * 0.4 +
        Math.sin(x * 2.5 + 3) * Math.cos(y * 1.5 + 1) * 0.15
      positions.setZ(i, height)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2.3, 0, 0]}
      position={[0, -1.5, 0]}
      receiveShadow
    >
      <meshStandardMaterial
        color="#2B3A2E"
        roughness={0.9}
        metalness={0.05}
        flatShading
      />
    </mesh>
  )
}

/**
 * Location marker pins — simple cone + sphere sprites.
 */
const MARKERS = [
  { id: 'bungalow', position: [0, 0.2, 0.5] as [number, number, number], title: 'The Bungalow', description: 'The century-old heritage bungalow — 12 bunks, teak floors, and views that make hotels feel like a mistake.' },
  { id: 'waterfall', position: [-2, 0.8, -1] as [number, number, number], title: 'Private Waterfall', description: '10-minute trail through the estate to a cascade that\'s not on any tourist map. Just you, cold mountain water, and ancient rocks.' },
  { id: 'stargazing', position: [1.5, 0.5, -2] as [number, number, number], title: 'Stargazing Deck', description: 'Zero light pollution at 6,000 feet. The Milky Way isn\'t a metaphor here — blankets, telescope, no cell service.' },
  { id: 'tea', position: [2.5, 0.1, 1.5] as [number, number, number], title: 'Tea Plantation', description: 'Working tea estate rows you can walk through at sunrise. The garden runs straight into the plantation — no fence, no boundary.' },
]

function MarkerPin({ position, onClick, isActive }: { position: [number, number, number]; onClick: () => void; isActive: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  return (
    <Float floatIntensity={0.3} speed={3}>
      <group ref={groupRef} position={position} onClick={onClick}>
        {/* Pin cone */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <coneGeometry args={[0.08, 0.3, 8]} />
          <meshStandardMaterial
            color={isActive ? '#C08A4E' : '#8B4A3D'}
            roughness={0.4}
            metalness={0.3}
            emissive={isActive ? '#C08A4E' : '#000'}
            emissiveIntensity={isActive ? 0.3 : 0}
          />
        </mesh>
        {/* Pin head sphere */}
        <mesh position={[0, 0.35, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial
            color={isActive ? '#d7ad6e' : '#C08A4E'}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>
      </group>
    </Float>
  )
}

function SceneContents({ onMarkerClick, activeMarker }: { onMarkerClick: (id: string) => void; activeMarker: string | null }) {
  return (
    <>
      <ambientLight intensity={0.4} color="#EFE9DC" />
      <directionalLight position={[5, 8, 5]} intensity={0.7} color="#d7ad6e" castShadow />
      <directionalLight position={[-3, 5, -3]} intensity={0.25} color="#8FA3A6" />

      <fog attach="fog" args={['#2B3A2E', 6, 18]} />

      <TerrainMesh />

      {MARKERS.map((m) => (
        <MarkerPin
          key={m.id}
          position={m.position}
          onClick={() => onMarkerClick(m.id)}
          isActive={activeMarker === m.id}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.5}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  )
}

/**
 * LocationScene — Interactive 3D terrain map (Blueprint Section 4.5).
 * Clicking a marker: GSAP tweens camera focus (future enhancement),
 * Framer Motion AnimatePresence card slides in with location info.
 */
export default function LocationScene() {
  const [activeMarker, setActiveMarker] = useState<string | null>(null)
  const [dpr, setDpr] = useState(1.5)

  const handleMarkerClick = useCallback((id: string) => {
    setActiveMarker((prev) => (prev === id ? null : id))
  }, [])

  const activeData = MARKERS.find((m) => m.id === activeMarker)

  return (
    <div className="relative h-[60vh] w-full">
      <Canvas
        camera={{ position: [4, 3, 6], fov: 50 }}
        dpr={dpr}
        gl={{ antialias: true }}
        style={{ background: 'transparent' }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(1.5)}
        />
        <SceneContents
          onMarkerClick={handleMarkerClick}
          activeMarker={activeMarker}
        />
      </Canvas>

      {/* Framer Motion info card overlay */}
      <AnimatePresence>
        {activeData && (
          <LocationCard
            title={activeData.title}
            description={activeData.description}
            onClose={() => setActiveMarker(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
