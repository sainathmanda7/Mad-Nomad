'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import * as THREE from 'three'

/**
 * SignboardMesh — The 3D carved-wood sign object (Blueprint Section 4.2).
 * Built from primitive Three.js geometries (no GLTF per Section 5):
 * - Rounded box for the main board
 * - Cylinders for chains
 * - MeshStandardMaterial with wood-brown, low roughness variation
 */
export function SignboardMesh() {
  const groupRef = useRef<THREE.Group>(null)

  // Mouse-move parallax on desktop (Rule 1: continuous per-frame input = useFrame, not GSAP)
  useFrame(({ pointer }) => {
    if (!groupRef.current) return
    const targetRotY = pointer.x * 0.08
    const targetRotX = -pointer.y * 0.04
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05)
  })

  // Wood material — bark brown, slightly rough
  const woodMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#4A2E1F'),
        roughness: 0.85,
        metalness: 0.05,
      }),
    []
  )

  // Chain material — dark metallic
  const chainMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#555555'),
        roughness: 0.3,
        metalness: 0.8,
      }),
    []
  )

  const chainLinks = 12
  const chainSpacing = 0.12

  return (
    <Float floatIntensity={0.4} rotationIntensity={0.15} speed={2}>
      <group ref={groupRef}>
        {/* Main Sign Board — extruded rounded box */}
        <mesh material={woodMaterial} position={[0, -1, 0]} castShadow>
          <boxGeometry args={[3.5, 0.8, 0.15, 4, 4, 1]} />
        </mesh>

        {/* Darker edge bevel */}
        <mesh position={[0, -1, -0.08]}>
          <boxGeometry args={[3.6, 0.85, 0.02]} />
          <meshStandardMaterial color="#2a1508" roughness={0.9} />
        </mesh>

        {/* Text on the sign */}
        <Text
          position={[0, -1, 0.09]}
          fontSize={0.32}
          color="#EFE9DC"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          MAD & NOMAD
        </Text>

        {/* Left Chain */}
        <group position={[-1.2, 0, 0]}>
          {Array.from({ length: chainLinks }).map((_, i) => (
            <mesh
              key={`lc-${i}`}
              material={chainMaterial}
              position={[0, -i * chainSpacing, 0]}
              rotation={[0, 0, i % 2 === 0 ? 0 : Math.PI / 2]}
            >
              <torusGeometry args={[0.04, 0.012, 8, 12]} />
            </mesh>
          ))}
        </group>

        {/* Right Chain */}
        <group position={[1.2, 0, 0]}>
          {Array.from({ length: chainLinks }).map((_, i) => (
            <mesh
              key={`rc-${i}`}
              material={chainMaterial}
              position={[0, -i * chainSpacing, 0]}
              rotation={[0, 0, i % 2 === 0 ? 0 : Math.PI / 2]}
            >
              <torusGeometry args={[0.04, 0.012, 8, 12]} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  )
}
